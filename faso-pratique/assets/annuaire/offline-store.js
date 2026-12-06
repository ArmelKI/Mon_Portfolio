const scope = new URL("../../", import.meta.url).pathname;
const DATABASE = scope === "/" ? "faso-pratique-offline" : "faso-pratique-offline:" + scope;
const STORE = "guides";
const LIMIT = 12;
const DAY = 24 * 60 * 60 * 1000;

export const isGuideId = (value) => typeof value === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(value);

function readable(item, now) {
  const saved = Date.parse(item.saved_at);
  const expiry = Date.parse(item.expires_at);
  return item.synthetic === true && isGuideId(item.id) && isGuideId(item.version) &&
    Number.isFinite(saved) && saved < expiry && now < expiry && expiry - saved <= DAY &&
    typeof item.title === "string" && Array.isArray(item.steps) && item.steps.every((step) => typeof step === "string") &&
    typeof item.source?.title === "string" && Number.isFinite(Date.parse(item.source.review_on)) &&
    Number.isFinite(Date.parse(item.published_on));
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function changeStore(operation) {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE, "readwrite");
    let result;
    transaction.oncomplete = () => { database.close(); resolve(result); };
    transaction.onabort = () => { database.close(); reject(transaction.error); };
    operation(transaction.objectStore(STORE), (value) => { result = value; });
  });
}

function visitCurrent(store, callback) {
  const request = store.getAll();
  request.onsuccess = () => {
    const items = [];
    const now = Date.now();
    for (const item of request.result) {
      if (readable(item, now)) items.push(item);
      else store.delete(item.id);
    }
    callback(items);
  };
}

export function copies() {
  return changeStore((store, done) => visitCurrent(store, done));
}

export function saveCopy(item) {
  if (!readable(item, Date.now())) throw new Error("invalid_copy");
  return changeStore((store, done) => visitCurrent(store, (items) => {
    if (items.length >= LIMIT && !items.some((entry) => entry.id === item.id)) {
      done(false);
      return;
    }
    store.put(item);
    done(true);
  }));
}

export function forget(id) {
  return changeStore((store) => store.delete(id));
}

export function discardOutdated(checked, versions) {
  const previous = new Map(checked.map((item) => [item.id, item.version]));
  return changeStore((store, done) => visitCurrent(store, (items) => {
    let count = 0;
    for (const item of items) {
      if (previous.get(item.id) === item.version && versions[item.id] !== item.version) {
        store.delete(item.id);
        count += 1;
      }
    }
    done(count);
  }));
}
