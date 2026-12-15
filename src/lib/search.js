export function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

export function getSearchScore(bike, normalizedSearch) {
  const make = normalizeText(bike.make);
  const model = normalizeText(bike.model);
  const fullName = normalizeText(`${bike.make} ${bike.model}`);

  if (fullName === normalizedSearch) return 100;
  if (model === normalizedSearch) return 90;
  if (make === normalizedSearch) return 80;

  if (fullName.startsWith(normalizedSearch)) return 70;
  if (model.startsWith(normalizedSearch)) return 60;
  if (make.startsWith(normalizedSearch)) return 50;

  if (fullName.includes(normalizedSearch)) return 40;
  if (model.includes(normalizedSearch)) return 30;
  if (make.includes(normalizedSearch)) return 20;

  const year = String(bike.year_start);
  if (year === normalizedSearch || (year + fullName).includes(normalizedSearch) || (fullName + year).includes(normalizedSearch)) return 15;
  return 0;
}