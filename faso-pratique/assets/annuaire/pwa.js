const base = new URL("../../", import.meta.url);
const portfolio = document.body.hasAttribute("data-portfolio-demo");

const installButton = document.querySelector("[data-pwa-install]");
if (installButton) {
  let deferredPrompt;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installButton.hidden = false;
  });
  installButton.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    installButton.disabled = true;
    try {
      await deferredPrompt.prompt();
    } finally {
      deferredPrompt = undefined;
      installButton.hidden = true;
      installButton.disabled = false;
    }
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = undefined;
    installButton.hidden = true;
  });
}

const saveButton = document.querySelector("[data-save-guide]");
if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register(new URL("service-worker.js", base), { type: "module" }).catch(() => undefined);
  if (saveButton && "indexedDB" in window) {
    navigator.serviceWorker.ready.then(() => { saveButton.hidden = false; });
  }
}

if (saveButton) {
  const status = document.querySelector("[data-offline-status]");
  saveButton.addEventListener("click", async () => {
    saveButton.disabled = true;
    status.hidden = false;
    status.textContent = "Enregistrement…";
    try {
      const { saveCopy, forget } = await import("./offline-store.js");
      const id = saveButton.dataset.saveGuide;
      const response = await fetch(new URL(portfolio ? `copies/${id}.json` : `api/v1/guides/${id}/copie/`, base), {
        credentials: "omit", cache: "no-store", redirect: "error",
      });
      if (response.status === 404 || response.status === 410) {
        await forget(id);
        status.textContent = "Ce guide a été retiré ou a expiré.";
        return;
      }
      if (!response.ok) throw new Error("snapshot_unavailable");
      const item = await response.json();
      if (item.id !== id) throw new Error("invalid_copy");
      if (portfolio) {
        const now = Date.now();
        const cutoff = item.valid_until ? Date.parse(item.valid_until) : Infinity;
        item.saved_at = new Date(now).toISOString();
        item.expires_at = new Date(Math.min(now + 24 * 60 * 60 * 1000, cutoff)).toISOString();
      }
      status.textContent = await saveCopy(item)
        ? "Copie enregistrée sur cet appareil."
        : "La limite de 12 guides est atteinte. Retirez une copie pour faire de la place.";
    } catch {
      status.textContent = "Enregistrement impossible. Vérifiez la connexion et l’espace disponible.";
    } finally {
      saveButton.disabled = false;
    }
  });
}
