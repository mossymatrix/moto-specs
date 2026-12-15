// Private catalog import. Keep the original photography separate from public assets.
import { mkdir, readdir } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";
import bikes from "../src/data/bikes.verified.json" with { type: "json" };

const folder = process.argv[2];
if (!folder) throw Error("Pass the path to the extracted originals/images directory");
const files = await readdir(folder);
const dest = "public/review-bikes";
await mkdir(dest, {recursive:true});

async function prepare(path, slug) {
  const {data,info} = await sharp(path).rotate().resize({width:2000,withoutEnlargement:true})
    .toColourspace("srgb").ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const {width:w,height:h} = info;
  const count = w*h;
  const gray = slug.includes("africa-twin");
  const transparent = data[3]===0;
  const mask = new Uint8Array(count);
  // Use the sides as the studio reference. Luminance changes from wall to floor.
  for (let y=0;y<h;y++) {
    const edge = 4*y*w;
    const floor = gray ? Math.min(data[edge],data[edge+4*w-4])-23 : 232;
    for (let x=0;x<w;x++) {
      const p=y*w+x, k=p*4;
      const lo=Math.min(data[k],data[k+1],data[k+2]);
      const hi=Math.max(data[k],data[k+1],data[k+2]);
      mask[p]=transparent ? +(data[k+3]>55) : +(lo<floor || hi-lo>14);
    }
  }
  // Find the frame bounds using dense rows and columns, ignoring peripheral specks.
  const cols=new Uint32Array(w),rows=new Uint32Array(h);
  for(let p=0;p<count;p++) if(mask[p]){ cols[p%w]++; rows[Math.floor(p/w)]++; }
  const x0=cols.findIndex(v=>v>h*.006),x1=cols.findLastIndex(v=>v>h*.006);
  const y0=rows.findIndex(v=>v>w*.004),y1=rows.findLastIndex(v=>v>w*.04);
  if(x0<0 || y0<0) throw Error("No subject for "+slug);
  if(!transparent) {
    // Remove the connected backdrop, keeping white body panels inside their contours.
    const queue=new Int32Array(count);
    let head=0, tail=0;
    function visit(p) {
      if(!mask[p]) { mask[p]=2; queue[tail++]=p; }
    }
    for(let x=0;x<w;x++){visit(x);visit(count-1-x);}
    for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1);}
    while(head<tail) {
      const p=queue[head++];
      if(p%w) visit(p-1);
      if(p%w<w-1) visit(p+1);
      if(p>=w) visit(p-w);
      if(p<count-w) visit(p+w);
    }
    for(let p=0;p<count;p++){
      const x=(p%w-x0)/(x1-x0),y=(Math.floor(p/w)-y0)/(y1-y0);
      const inWheel = y>.52 && (x<.30 || x>.70);
      const gap = (y>.85 && x>.3 && x<.7) || (y<.22 && x<.7);
      if(mask[p]===2 || (!mask[p] && y>.56 && x>.52 && x<.75 && !slug.includes("panigale")) || (!mask[p] && (inWheel || gap))) data[p*4+3]=0;
      // Fade residual neutral floor shadows without erasing tires.
      if (y>.935 && data[p*4+3]) {
        const k=p*4;
        const tone=Math.min(data[k],data[k+1],data[k+2]);
        if(tone>63){
          const white=gray ? 212 : 254;
          data[k+3]=Math.max(0,Math.round(255*(white-tone)/(white-63)));
          data[k]=data[k+1]=data[k+2]=38;
        }
      }
    }
  }
  const left=Math.max(0,x0-3),top=Math.max(0,y0-3);
  const width=Math.min(w,x1+4)-left,height=Math.min(h,y1+4)-top;
  const scale=Math.min(1140/width,650/height);
  const sw=Math.round(width*scale),sh=Math.round(height*scale);
  const subject=await sharp(data,{raw:{width:w,height:h,channels:4}})
    .extract({left,top,width,height}).resize(sw,sh,{fit:"fill"}).png().toBuffer();
  const result=await sharp({create:{width:1200,height:700,channels:4,background:'#00000000'}})
    .composite([{input:subject,left:Math.floor((1200-sw)/2),top:678-sh}])
    .webp({quality:84,alphaQuality:95}).toFile(join(dest,slug+".webp"));
  console.log(slug,sw,sh,result.size);
}

for(const {slug} of bikes) {
  const matches=files.filter(file=>parse(file).name===slug && /\.(webp|jpe?g|png)$/i.test(file));
  if(matches.length!==1) throw Error("Expected one source image for "+slug);
  await prepare(join(folder,matches[0]),slug);
}
