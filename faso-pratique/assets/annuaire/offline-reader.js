import { copies, discardOutdated, forget, isGuideId } from "./offline-store.js";

const base = new URL("../../", import.meta.url);
const portfolio = document.body.hasAttribute("data-portfolio-demo");
const queryId = new URL(location.href).searchParams.get("guide");
const guideId = isGuideId(queryId) ? queryId : null;
const status = document.querySelector("[data-shelf-status]");
const list = document.querySelector("[data-shelf-list]");
const article = document.querySelector("[data-shelf-guide]");
const empty = document.querySelector("[data-shelf-empty]");
const dateFormat = new Intl.DateTimeFormat("fr", { dateStyle: "long", timeZone: "Africa/Ouagadougou" });
const momentFormat = new Intl.DateTimeFormat("fr", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Ouagadougou",
});

function put(root, field, value) {
  root.querySelector(`[data-${field}]`).textContent = value;
}

async function verify(items) {
  if (!navigator.onLine || !items.length) return 0;
  const params = new URLSearchParams();
  for (const item of items) params.append("id", item.id);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch(new URL(portfolio ? "copies/versions.json" : `api/v1/guides/disponibilite/?${params}`, base), {
      credentials: "omit", cache: "no-store", redirect: "error", signal: controller.signal,
    });
    if (!response.ok) return null;
    const { versions } = await response.json();
    if (!versions || Array.isArray(versions) || typeof versions !== "object") return null;
    return await discardOutdated(items, versions);
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function showArticle(item) {
  put(article, "guide-title", item.title);
  put(article, "guide-summary", item.summary);
  put(article, "guide-territory", `${item.city} · ${item.category}`);
  put(article, "guide-published", dateFormat.format(new Date(item.published_on)));
  put(article, "guide-saved", momentFormat.format(new Date(item.saved_at)));
  put(article, "guide-expiry", momentFormat.format(new Date(item.expires_at)));
  put(article, "guide-source", item.source.title);
  put(article, "guide-source-review", dateFormat.format(new Date(item.source.review_on)));
  put(article, "guide-audience", item.audience || "Non renseigné");
  put(article, "guide-documents", item.documents || "Non renseignées");
  put(article, "guide-cost", item.cost || "Non renseigné");
  put(article, "guide-delay", item.delay || "Non renseigné");
  const steps = item.steps.map((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
  });
  article.querySelector("[data-guide-steps]").replaceChildren(...steps);
  article.querySelector("[data-guide-live]").href = new URL(`guides/${item.id}/`, base);
  article.querySelector("[data-guide-notice]").href = new URL(`guides/${item.id}/source/`, base);
  article.hidden = false;
}

function showList(items) {
  const template = document.querySelector("#offline-row");
  const rows = [...items].sort((a, b) => Date.parse(b.saved_at) - Date.parse(a.saved_at)).map((item) => {
    const row = template.content.cloneNode(true);
    put(row, "row-title", item.title);
    put(row, "row-expiry", momentFormat.format(new Date(item.expires_at)));
    row.querySelector("[data-row-title]").href = new URL(`hors-ligne/?guide=${item.id}`, base);
    const remove = row.querySelector("[data-remove]");
    remove.setAttribute("aria-label", `Supprimer la copie de « ${item.title} »`);
    remove.addEventListener("click", async () => {
      remove.disabled = true;
      try {
        await forget(item.id);
        await refresh("Copie supprimée.");
        document.querySelector("#offline-title").focus();
      } catch {
        status.textContent = "Suppression impossible. Réessayez.";
        remove.disabled = false;
      }
    });
    return row;
  });
  list.replaceChildren(...rows);
  list.hidden = rows.length === 0;
}

let generation = 0;
let expiryTimer;
let visibleUntil = Infinity;

async function refresh(message = "") {
  const current = ++generation;
  clearTimeout(expiryTimer);
  if (Date.now() >= visibleUntil) {
    article.hidden = true;
    list.hidden = true;
  }
  try {
    const items = await copies();
    const removed = await verify(items);
    const verified = await copies();
    if (current !== generation) return;
    const selected = verified.find((item) => item.id === guideId);
    article.hidden = true;
    list.hidden = true;
    empty.hidden = false;
    if (selected) {
      showArticle(selected);
      empty.hidden = true;
    } else if (!guideId && verified.length) {
      showList(verified);
      empty.hidden = true;
    }
    empty.textContent = guideId ? "La copie de ce guide est absente ou a expiré." : "Aucun guide enregistré sur cet appareil.";
    status.textContent = message || (removed > 0
      ? "Les copies retirées ou remplacées ont été supprimées."
      : removed === null
        ? "Vérification indisponible. Consultez la version en ligne dès que possible."
        : navigator.onLine
          ? "Copies enregistrées sur cet appareil."
          : "Hors connexion. Vérifiez la version en ligne après reconnexion.");
    visibleUntil = Math.min(...verified.map((item) => Date.parse(item.expires_at)));
    if (Number.isFinite(visibleUntil)) {
      expiryTimer = setTimeout(refresh, Math.max(0, visibleUntil - Date.now()));
    }
  } catch {
    if (current !== generation) return;
    article.hidden = true;
    list.hidden = true;
    empty.hidden = true;
    status.textContent = "Le stockage hors ligne est indisponible dans ce navigateur.";
  }
}

window.addEventListener("online", () => refresh());
window.addEventListener("offline", () => refresh());
window.addEventListener("pageshow", (event) => { if (event.persisted) refresh(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
refresh();
