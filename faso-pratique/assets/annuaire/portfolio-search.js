const results = document.querySelector("[data-demo-results]");
if (results) {
  const criteria = new URLSearchParams(location.search);
  const fields = document.querySelector(".app-filters").elements;
  for (const name of ["q", "city", "area", "category"]) {
    if (fields.namedItem(name) && criteria.has(name)) fields.namedItem(name).value = criteria.get(name);
  }
  if (["city", "area", "category"].some((key) => fields.namedItem(key)?.value)) {
    const advanced = document.querySelector(".app-filter-options");
    if (advanced) advanced.open = true;
  }
  const normalized = (text) => text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
  const noise = new Set("a au aux chez d dans de des du en et l la le les ou pour un une".split(" "));
  const words = normalized(fields.q.value).match(/[\p{L}\p{N}]+/gu) || [];
  const significant = words.filter((word) => !noise.has(word));
  const terms = significant.length ? significant : words;
  const type = results.dataset.kind;
  let count = 0;
  let guides = 0;
  for (const row of results.querySelectorAll("[data-demo-place], [data-demo-guide]")) {
    const isGuide = "demoGuide" in row.dataset;
    const searchText = normalized(row.textContent + " " + row.dataset.keywords)
      .replace(/\breparation(s)?\b/g, "reparation reparateur");
    const filters = ["city", "area", "category"];
    const matches = filters.every((key) => {
      const field = fields.namedItem(key);
      return !field?.value || (key === "area" && isGuide) || row.dataset[key] === field.value;
    }) && terms.every((term) => searchText.includes(term));
    row.hidden = !matches;
    if (matches && isGuide) guides += 1;
    if (matches && (type === "guide" || !isGuide)) count += 1;
  }
  const related = results.querySelector(".guide-related");
  if (related) related.hidden = guides === 0;
  results.querySelector("[data-demo-count]").textContent = type === "guide"
    ? count + (count > 1 ? " guides" : " guide")
    : count + (count > 1 ? " lieux" : " lieu");
  const empty = results.querySelector("[data-demo-empty]");
  if (empty) empty.hidden = count > 0;
}
