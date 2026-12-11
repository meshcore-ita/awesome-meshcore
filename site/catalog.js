import { description, fill, label, lang, t } from "./i18n.js";

const form = document.querySelector("#filters");
const fields = [...form.querySelectorAll("input, select")];
const [search, category, subcategory, sort] = fields;
const subcategoryField = document.querySelector("#subcategory-field");
const preview = document.querySelector("#preview");
preview.addEventListener("click", event => {
  if (event.target === preview) preview.close();
});
const status = document.querySelector("#status");
const results = document.querySelector("#results");
const starNote = document.querySelector("#star-note");
const collator = new Intl.Collator(lang, { sensitivity: "base", numeric: true });
const numberFormat = new Intl.NumberFormat(lang);
const activityLabels = Object.fromEntries(
  ["active", "quiet", "dormant", "archived"].map(state => [state, t(`${state}Activity`)]),
);

function translatePage() {
  document.documentElement.lang = lang;
  const $ = selector => document.querySelector(selector);
  const [itaLink, sourceLink] = $("#footer").querySelectorAll("a");
  fill($("#lede"), "lede", { link: $("#lede a") });
  fill($("#footer"), "footer", { ita: itaLink, source: sourceLink });
  sourceLink.textContent = t("source");
  fill(starNote, "starNote", { code: starNote.querySelector("code") });
  $("#contribute").textContent = t("contribute");
  search.placeholder = t("searchPlaceholder");
  search.setAttribute("aria-label", t("searchLabel"));
  $("#category-label").textContent = t("category");
  $("#subcategory-label").textContent = t("group");
  $("#sort-label").textContent = t("sortBy");
  category.options[0].text = t("all");
  sort.options[0].text = t("stars");
  sort.options[1].text = t("name");
  status.textContent = t("loading");
  $("#stats").setAttribute("aria-label", t("summary"));
  preview.querySelector("button").setAttribute("aria-label", t("closePreview"));
  const note = $("#translated-note");
  note.textContent = t("translated");
  note.hidden = !note.textContent;
  const toggle = $("#language");
  const other = lang === "it" ? "en" : "it";
  const url = new URL(location.href);
  url.searchParams.set("lang", other);
  toggle.href = url;
  toggle.hreflang = other;
  toggle.lang = other;
  toggle.textContent = t("switchLanguage");
  toggle.title = t("switchLanguageTitle");
}

function element(type, className, text) {
  const node = document.createElement(type);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const linkIcons = {
  Repository: "m9 6-6 6 6 6m6-12 6 6-6 6",
  Website: "M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM2 12h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20Z",
};

function projectLink(url, label) {
  const anchor = element("a", "project-link");
  anchor.href = url;
  anchor.title = label === "Repository" ? t("repository") : label === "Website" ? t("website") : label;
  anchor.setAttribute("aria-label", anchor.title);
  if (label === "GitHub" || label === "GitLab") {
    const icon = element("span", `brand-icon ${label.toLowerCase()}`);
    icon.setAttribute("aria-hidden", "true");
    anchor.append(icon);
    return anchor;
  }
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", linkIcons[label]);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "1.7");
  svg.append(path);
  anchor.append(svg);
  return anchor;
}

function card(project) {
  const article = element("article", "card");
  const identity = element("div", "identity");
  const initial = project.name.trim().slice(0, 1).toUpperCase();
  const icon = element("span", "icon", initial);
  icon.setAttribute("aria-hidden", "true");
  if (project.icon && project.icon !== project.screenshot) {
    const img = element("img");
    img.alt = "";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => { icon.textContent = initial; }, { once: true });
    img.src = project.icon;
    icon.replaceChildren(img);
  }
  const heading = element("h2");
  const link = element("a", "", project.name);
  link.href = project.repo_url ?? project.website_url;
  heading.append(link);
  const title = element("div");
  const categoryLabel = element("div", "category");
  categoryLabel.append(project.subcategory ? `${label(project.category)} · ${label(project.subcategory)}` : label(project.category));
  const footer = element("div", "metadata");
  if (Object.hasOwn(activityLabels, project.activity)) {
    const activity = activityLabels[project.activity];
    const dot = element("span", `activity-dot ${project.activity}`);
    dot.dataset.tooltip = activity;
    dot.setAttribute("role", "img");
    dot.tabIndex = 0;
    dot.setAttribute("aria-label", activity);
    footer.append(dot);
  }
  if (project.closed_source) {
    const badge = element("span", "closed-source", t("closedSource"));
    badge.title = t("closedSourceTitle");
    heading.append(" ", badge);
  }
  title.append(heading, categoryLabel);
  if (Number.isInteger(project.stars)) {
    const count = numberFormat.format(project.stars);
    const stars = element("div", "stars");
    stars.title = t("starsTitle", { count });
    const icon = element("span", "star-icon");
    icon.setAttribute("role", "img");
    icon.setAttribute("aria-label", t("starsLabel"));
    stars.append(icon, count);
    footer.append(stars);
  }
  identity.append(icon, title);
  const links = element("div", "project-links");
  if (project.repo_url) {
    const host = new URL(project.repo_url).hostname.toLowerCase();
    const kind = host === "github.com" ? "GitHub" : host === "gitlab.com" ? "GitLab" : "Repository";
    links.append(projectLink(project.repo_url, kind));
  }
  if (project.website_url) links.append(projectLink(project.website_url, "Website"));
  identity.append(links);
  article.append(identity, element("p", "description", description(project)), footer);
  if (project.screenshot) {
    const button = element("button", "thumbnail");
    button.type = "button";
    button.title = t("preview", { name: project.name });
    button.setAttribute("aria-label", button.title);
    button.setAttribute("aria-haspopup", "dialog");
    const screenshot = element("img", "screenshot");
    screenshot.alt = "";
    screenshot.loading = "lazy";
    screenshot.referrerPolicy = "no-referrer";
    screenshot.addEventListener("error", () => button.remove(), { once: true });
    screenshot.src = project.screenshot;
    button.append(screenshot);
    button.addEventListener("click", () => {
      preview.querySelector("strong").textContent = project.name;
      const image = preview.querySelector("img");
      image.referrerPolicy = "no-referrer";
      image.src = project.screenshot;
      image.alt = t("screenshot", { name: project.name });
      preview.showModal();
    });
    footer.append(button);
  }
  return article;
}

async function start() {
  const response = await fetch("./catalog.json", { cache: "no-cache" });
  if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
  const { categories, subcategories, projects } = await response.json();
  const hasStars = projects.some(project => Number.isInteger(project.stars));
  const countries = (subcategories.Communities ?? []).filter(name => name !== "Virtual" && name !== "Europe");
  const openSource = projects.filter(project => !project.closed_source).length;
  document.querySelector("#stats").replaceChildren(...[
    [projects.length, t("projectsStat")],
    [categories.length, t("categoriesStat")],
    [countries.length, t("countriesStat")],
    [`${Math.round(openSource / projects.length * 100)}%`, t("openSourceStat")],
  ].map(([value, label]) => {
    const stat = element("div", "stat");
    stat.append(element("b", "", typeof value === "number" ? numberFormat.format(value) : value), element("span", "", label));
    return stat;
  }));
  for (const name of categories) {
    category.add(new Option(label(name), name));
  }
  const defaults = new Map(fields.map(field => [field, field.value]));
  const cards = new Map();
  function fillSubcategories() {
    const names = subcategories[category.value] ?? [];
    const selected = subcategory.value;
    subcategory.replaceChildren(new Option(t("allGroups"), ""), ...names
      .map(name => new Option(label(name), name))
      .sort((a, b) => collator.compare(a.text, b.text)));
    subcategory.value = names.includes(selected) ? selected : "";
    subcategoryField.hidden = names.length === 0;
  }
  function render() {
    fillSubcategories();
    starNote.hidden = sort.value !== "stars" || hasStars;
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = projects.filter(project => {
      if (category.value && project.category !== category.value) return false;
      if (subcategory.value && project.subcategory !== subcategory.value) return false;
      const groups = project.subcategory ? `${project.subcategory} ${label(project.subcategory)}` : "";
      const text = `${project.name} ${groups} ${project.description} ${description(project)}`.toLowerCase();
      return words.every(word => text.includes(word));
    });
    matches.sort((a, b) => {
      if (sort.value === "stars") {
        const byStars = (b.stars ?? -1) - (a.stars ?? -1);
        if (byStars) return byStars;
      }
      return collator.compare(a.name, b.name);
    });
    results.replaceChildren(...matches.map(project => {
      if (!cards.has(project)) cards.set(project, card(project));
      return cards.get(project);
    }));
    status.textContent = matches.length
      ? t("status", { count: numberFormat.format(matches.length), total: numberFormat.format(projects.length) })
      : t("noMatch");
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    category.value = params.get(category.id) ?? defaults.get(category);
    fillSubcategories();
    for (const field of fields) {
      field.value = params.get(field.id) ?? defaults.get(field);
      if (field instanceof HTMLSelectElement && field.selectedIndex < 0) field.value = defaults.get(field);
    }
    render();
  }

  function saveFilters() {
    const url = new URL(location.href);
    url.searchParams.delete("view");
    url.searchParams.delete("type");
    url.searchParams.delete("tag");
    for (const field of fields) {
      if (field.value === defaults.get(field)) url.searchParams.delete(field.id);
      else url.searchParams.set(field.id, field.value);
    }
    history.replaceState(null, "", url);
  }
  form.addEventListener("input", () => {
    render();
    saveFilters();
  });
  form.addEventListener("submit", event => event.preventDefault());
  window.addEventListener("popstate", restore);
  restore();
}

translatePage();
start().catch(error => {
  status.textContent = t("loadError");
  console.error(error);
});
