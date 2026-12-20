const byId = id => document.getElementById(id);
const theme = byId("theme");
function applyTheme() {
  const dark = preference ? preference === "alternate" : systemDark.matches;
  document.documentElement.classList.toggle("dark", dark);
  theme.setAttribute("aria-pressed", String(dark));
}
applyTheme();
theme.hidden = false;
theme.addEventListener("click", () => {
  preference = document.documentElement.classList.contains("dark") ? "default" : "alternate";
  applyTheme();
  try { localStorage.setItem(themeKey, preference); } catch {}
});
systemDark.addEventListener("change", applyTheme);
window.addEventListener("storage", event => {
  if (event.key === themeKey || event.key === null) {
    preference = event.newValue;
    applyTheme();
  }
});

const picker = byId("choice");
const source = byId("source");
const postgres = source.querySelector('[value="postgresql"]');
const notes = {
  "web-data": "This chapter reads files from the web. You'll need an internet connection.",
  bb68: "The template also downloads portfolio returns from Ken French's website.",
  accruals: "The template also downloads portfolio returns from Ken French's website.",
  mechanisms: "This chapter has discussion questions only. Write your answers in prose.",
  "natural-revisited": "Keep causal-diagram.R in the project folder. The template also uses industry definitions from Ken French.",
  glms: "The WRDS tables alone won't reproduce the application.",
  psm: "Matching produces a PDF. You'll need a LaTeX installation."
};

function showChapter() {
  const option = picker.selectedOptions[0];
  const id = option.value;
  const number = option.text.split(".")[0];
  picker.title = option.text;
  const chapter = "Chapter " + number;
  const tables = option.dataset.tables?.split(" ") ?? [];
  const bookOnly = option.dataset.bookOnly?.split(" ") ?? [];
  const shared = option.dataset.shared === "true";
  const wrds = tables.length > 0;
  const pg = wrds && postgres.checked;
  const local = wrds && !pg;
  const stem = id + (local && !shared ? "-pq" : "");
  const file = stem + ".qmd";
  const pdf = id === "psm";
  const output = stem + (pdf ? ".pdf" : ".html");

  source.hidden = !wrds;
  document.querySelectorAll("[data-file]").forEach(el => el.textContent = file);
  document.querySelectorAll("[data-output]").forEach(el => el.textContent = output);
  document.querySelectorAll("[data-chapter]").forEach(el => el.textContent = chapter);
  byId("number").textContent = number;
  byId("read").textContent = "Read " + chapter + " ↗";
  byId("read").href = "https://iangow.github.io/far_book/" + id + ".html";
  byId("extra").textContent = notes[id] || "";
  byId("extra").hidden = !notes[id];
  byId("standalone").textContent = "quarto render " + file + " --to html --embed-resources";
  byId("single").hidden = pdf;
  byId("tex").hidden = !pdf;
  byId("sec-link").hidden = byId("sec").hidden = id !== "glms";
  byId("first-question").hidden = id !== "r-intro";
  for (const key of ["run-step", "code-tip", "example"]) byId(key).hidden = id === "mechanisms";

  const packages = ["iangow/farr", "knitr", "rmarkdown"];
  if (local) packages.push("iangow/db2pqr", "RcppTOML");
  if (shared) packages.push(pg ? "RPostgres" : "duckdb");
  const extra = pg ? option.dataset.pgPackages : option.dataset.packages;
  if (extra) packages.push(...extra.split(" "));
  const lines = [];
  for (let i = 0; i < packages.length; i += 4) {
    lines.push(packages.slice(i, i + 4).map(name => '"' + name + '"').join(", "));
  }
  byId("install").textContent = "pak::pak(c(" + lines.join(",\n  ") + "))";

  byId("data-note").textContent = !wrds ? "No WRDS data needed." :
    pg ? "Query WRDS directly using your PostgreSQL connection." :
    "DuckDB reads local Parquet files. Download a table once and reuse it across chapters.";
  if (shared) {
    byId("data-note").textContent = "The worked example uses " + tables.join(", ") +
      ". You can do the exercises without WRDS. Both choices use the same template.";
  }
  byId("data-link").hidden = byId("data-step").hidden = !local;
  byId("pg-link").hidden = byId("pg-step").hidden = !pg;
  byId("all-data").hidden = byId("all-link").hidden = pg;
  const count = tables.length + (tables.length === 1 ? " WRDS table" : " WRDS tables");
  byId("table-count").textContent = "Check " + count + " ↓";
  byId("tables-intro").textContent = chapter + " uses " + count +
    (id === "glms" ? " including the optional preparation steps." : ".");
  byId("tables").replaceChildren(...tables.map(name => {
    const item = document.createElement("li");
    const code = document.createElement("code");
    code.textContent = name;
    item.append(code);
    if (bookOnly.includes(name)) item.append(" (book only)");
    return item;
  }));
  const arg = '"' + id + '"';
  const check = "farr::check_data(" + arg + ")";
  const commands = {
    check,
    preview: "farr::fetch_data(" + arg + ", dry_run = TRUE)",
    fetch: "farr::fetch_data(" + arg + ")\n" + check,
    update: "farr::update_data(" + arg + ", archive = TRUE)"
  };
  document.querySelectorAll("[data-command]").forEach(el => {
    el.textContent = local ? commands[el.dataset.command] : "";
  });

  const feedback = new URL("https://github.com/iangow/far_templates/issues/new");
  feedback.searchParams.set("body", chapter + " (" + file + ")\n\n" +
    "<!-- Describe the issue or suggestion. Leave out passwords, settings, data and answers. -->\n");
  document.querySelectorAll("a.feedback").forEach(link => link.href = feedback.href);
}

// Use a shareable URL for an assignment. The same picker works offline.
const url = new URL(location.href);
const requested = url.searchParams.get("chapter");
if ([...picker.options].some(option => option.value === requested)) picker.value = requested;
if (url.searchParams.get("source") === "postgresql") postgres.checked = true;
picker.disabled = false;
showChapter();
function selectChapter() {
  showChapter();
  if (location.protocol === "file:") return;
  url.searchParams.set("chapter", picker.value);
  if (postgres.checked && !source.hidden) url.searchParams.set("source", "postgresql");
  else url.searchParams.delete("source");
  url.hash = "chapter";
  history.replaceState(null, "", url);
}
picker.addEventListener("change", selectChapter);
source.addEventListener("change", selectChapter);

function openDetail(hash) {
  const target = byId(hash.slice(1));
  if (target?.tagName === "DETAILS") target.open = true;
}
window.addEventListener("hashchange", () => openDetail(location.hash));
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", () => openDetail(link.hash));
});
openDetail(location.hash);

const notification = byId("notification");
let timer;
async function copyText(el) {
  try {
    await navigator.clipboard.writeText(el.textContent);
    notification.textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(el);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    notification.textContent = "Use your device's Copy command";
  }
  clearTimeout(timer);
  timer = setTimeout(() => notification.textContent = "", 2400);
}
const copy = document.querySelector("[data-copy]");
copy.hidden = false;
copy.addEventListener("click", () => copyText(byId(copy.dataset.copy)));
document.querySelectorAll("pre:not(.sample pre)").forEach(pre => {
  const block = document.createElement("div");
  block.className = "command";
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy";
  button.addEventListener("click", () => copyText(pre));
  pre.replaceWith(block);
  block.append(pre, button);
});
