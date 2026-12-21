export function normalizePropertyName(name?: string | number): string {
  if (!name) return "";
  const segments = String(name).split(/[, _-]/);
  return segments
    .filter((value) => !!value)
    .map((word, i) => {
      if (i === 0) return word.toLowerCase();
      return word.at(0)!.toUpperCase().concat(word.slice(1));
    })
    .join("");
}
