// Dependency-free, project-specific schema and dataset checks.
// Not a general-purpose JSON Schema implementation.
function checkSchema(value, schema, path = "", errors = []) {
  // Deliberately limited to the keywords used by Moto Specs v1.
  const supported = new Set(["$schema","$id","title","description","type","const","enum","pattern","format","minimum","maximum","exclusiveMinimum","minLength","minItems","uniqueItems","items","properties","required","additionalProperties","allOf","if","then"]);
  for (const key of Object.keys(schema)) if (!supported.has(key)) throw new Error(`Unsupported schema keyword: ${key}`);
  const fail = message => errors.push(`${path || "/"}: ${message}`);
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const typeMatches = type => ({object:()=>value!==null&&typeof value==="object"&&!Array.isArray(value),array:()=>Array.isArray(value),null:()=>value===null,string:()=>typeof value==="string",number:()=>typeof value==="number"&&Number.isFinite(value),integer:()=>Number.isInteger(value),boolean:()=>typeof value==="boolean"}[type]?.() ?? false);
  if (schema.type && ![schema.type].flat().some(typeMatches)) {fail(`expected ${[schema.type].flat().join(" or ")}`);return errors;}
  if (own(schema,"const") && value!==schema.const) fail(`expected ${JSON.stringify(schema.const)}`);
  if (schema.enum && !schema.enum.includes(value)) fail("not an allowed value");
  if (typeof value==="string") {
    if (schema.minLength!==undefined && value.trim().length<schema.minLength) fail("empty or too short");
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) fail("invalid format or identifier");
    if (schema.format==="uuid" && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) fail("invalid UUID");
    if (schema.format==="date" && (!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value))||new Date(value).toISOString().slice(0,10)!==value)) fail("invalid calendar date");
    if (schema.format==="uri") {try {new URL(value);if (/\s/.test(value)) fail("invalid URI");}catch {fail("invalid absolute URI");}}
    if (schema.format && !["uuid","date","uri"].includes(schema.format)) throw new Error(`Unsupported format: ${schema.format}`);
  }
  if (typeof value==="number") {
    if (!Number.isFinite(value)) fail("must be finite");
    if (schema.minimum!==undefined && value<schema.minimum) fail(`must be at least ${schema.minimum}`);
    if (schema.maximum!==undefined && value>schema.maximum) fail(`must be at most ${schema.maximum}`);
    if (schema.exclusiveMinimum!==undefined && value<=schema.exclusiveMinimum) fail(`must exceed ${schema.exclusiveMinimum}`);
  }
  if (Array.isArray(value)) {
    if (schema.minItems!==undefined && value.length<schema.minItems) fail(`requires at least ${schema.minItems} items`);
    if (schema.uniqueItems && new Set(value.map(x=>JSON.stringify(x))).size!==value.length) fail("duplicate items");
    if (schema.items) value.forEach((item,index)=>checkSchema(item,schema.items,`${path}/${index}`,errors));
  } else if (value!==null && typeof value==="object") {
    for (const key of schema.required||[]) if (!own(value,key)) errors.push(`${path}/${key}: required field missing`);
    for (const key of Object.keys(value)) {
      if (own(schema.properties||{},key)) checkSchema(value[key],schema.properties[key],`${path}/${key}`,errors);
      else if (schema.additionalProperties===false) errors.push(`${path}/${key}: unexpected field`);
    }
  }
  for (const rule of schema.allOf||[]) checkSchema(value,rule,path,errors);
  if (schema.if && checkSchema(value,schema.if,path,[]).length===0 && schema.then) checkSchema(value,schema.then,path,errors);
  return errors;
}

function validateDataset(records, schema, categories, {publish=false}={}) {
  const errors=[];
  if (!Array.isArray(records)) return ["/: expected an array of motorcycle records"];
  if (publish && !records.length) errors.push("/: publication dataset must not be empty");
  const countries=new Set("AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" "));
  const ids=new Map(),slugs=new Map(),ranges=new Map();
  const normalize=x=>x===null?"":x.normalize("NFKC").trim().toLowerCase().replace(/\s+/g," ");
  const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const known=x=>x!==null;
  const groups=["engine","performance","transmission","chassis","suspension","brakes","wheels","dimensions","weight_capacity","features","maintenance"];
  const positive=["engine/displacement_cc","engine/bore_mm","engine/stroke_mm","performance/power_kw","performance/torque_nm","performance/top_speed_kph","chassis/wheelbase_mm","wheels/front_rim_in","wheels/rear_rim_in","dimensions/seat_height_mm","dimensions/seat_height_max_mm","dimensions/length_mm","dimensions/width_mm","dimensions/height_mm","weight_capacity/dry_weight_kg","weight_capacity/wet_weight_kg","weight_capacity/fuel_capacity_l","weight_capacity/battery_capacity_kwh","maintenance/service_interval_km"];
  records.forEach((bike,index)=>{
    const path=`/${index}`;
    const structural=checkSchema(bike,schema,path);
    errors.push(...structural);
    if(structural.length) return;
    const fail=(field,message)=>errors.push(`${path}${field}: ${message}`);
    for(const [field,map] of [["id",ids],["slug",slugs]]) {
      if(map.has(bike[field])) fail(`/${field}`,`duplicate of record ${map.get(bike[field])+1}`);
      else map.set(bike[field],index);
    }
    if(bike.slug.includes("-vs-")) fail("/slug","the -vs- comparison separator is reserved");
    if(bike.market!==null&&!countries.has(bike.market)) fail("/market","not an ISO 3166-1 alpha-2 country code");
    if(!own(categories,bike.category)) fail("/category","unknown category");
    else if(bike.subcategory!==null&&!categories[bike.category].includes(bike.subcategory)) fail("/subcategory","not allowed for this category");
    if(bike.year_start>bike.year_end) fail("/year_end","must be >= year_start");
    else {
      const key=JSON.stringify([normalize(bike.make),normalize(bike.model),normalize(bike.trim),bike.market]);
      const previous=ranges.get(key)||[];
      for(const other of previous) if(bike.year_start<=other.end&&bike.year_end>=other.start) fail("/year_start",`overlaps record ${other.index+1} for the same identity`);
      previous.push({start:bike.year_start,end:bike.year_end,index});ranges.set(key,previous);
    }
    for(const field of positive) {
      const [group,key]=field.split("/");
      if(known(bike[group][key])&&bike[group][key]<=0) fail(`/${field}`,"must be positive or null");
    }
    const d=bike.dimensions,w=bike.weight_capacity,p=bike.performance,t=bike.transmission,v=bike.verification;
    if(known(d.seat_height_max_mm)&&(!known(d.seat_height_mm)||d.seat_height_max_mm<d.seat_height_mm)) fail("/dimensions/seat_height_max_mm","requires a lower seat height no greater than the upper value");
    if(known(w.dry_weight_kg)&&known(w.wet_weight_kg)&&w.wet_weight_kg<w.dry_weight_kg) fail("/weight_capacity/wet_weight_kg","less than dry weight; reconcile source definitions");
    if(known(w.weight_without_fuel_kg)) {
      if(known(w.wet_weight_kg)&&w.weight_without_fuel_kg>w.wet_weight_kg) fail("/weight_capacity/weight_without_fuel_kg","exceeds wet weight");
      if(known(w.dry_weight_kg)&&w.weight_without_fuel_kg<w.dry_weight_kg) fail("/weight_capacity/weight_without_fuel_kg","less than dry weight");
    }
    if(known(t.gears)&&known(t.gear_ratios)&&t.gears!==t.gear_ratios.length) fail("/transmission/gear_ratios","number of ratios must match fixed forward gears");
    for(const [prefix,unit] of [["power","kw"],["torque","nm"]]) {
      if(!known(p[`${prefix}_${unit}`])&&known(p[`${prefix}_rpm`])) fail(`/performance/${prefix}_${unit}`,"peak RPM requires a corresponding measurement");
    }
    if(publish&&v.status!=="verified") fail("/verification/status","draft cannot be published");
    if(publish&&bike.id==="00000000-0000-4000-8000-000000000001") fail("/id","synthetic template cannot be published");
    if(v.status==="draft"&&v.verified_on!==null) fail("/verification/verified_on","draft verification date must be null");
    const sourceIds=new Set();
    for(const [i,source] of v.sources.entries()) {
      if(sourceIds.has(source.id)) fail(`/verification/sources/${i}/id`,"duplicate source ID");
      sourceIds.add(source.id);
      if(!source.url&&!source.locator) fail(`/verification/sources/${i}`,"requires a URL or document locator");
      if(v.verified_on&&source.accessed_on>v.verified_on) fail(`/verification/sources/${i}/accessed_on`,"later than verification date");
    }
    const fields=new Map();
    for(const key of ["make","model","trim","market","year_start","year_end","category","subcategory"]) fields.set(`/${key}`,bike[key]);
    for(const group of groups) for(const [key,value] of Object.entries(bike[group])) fields.set(`/${group}/${key}`,value);
    const covered=new Set();
    for(const [i,evidence] of v.evidence.entries()) {
      let valid=true;
      if(!fields.has(evidence.field)||fields.get(evidence.field)===null) {fail(`/verification/evidence/${i}/field`,"must reference a populated identity or specification field");valid=false;}
      for(const id of evidence.source_ids) if(!sourceIds.has(id)) {fail(`/verification/evidence/${i}/source_ids`,`unknown source ${id}`);valid=false;}
      if(valid) covered.add(evidence.field);
    }
    if(v.status==="verified") for(const [field,value] of fields) if(known(value)&&!covered.has(field)) fail(field,"verified value requires source evidence");
  });
  return errors;
}

export { checkSchema, validateDataset };
