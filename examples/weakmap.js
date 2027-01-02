const cache = new WeakMap();

function getMeta(obj) {
  if (!cache.has(obj)) cache.set(obj, { accessed: Date.now() });
  return cache.get(obj);
}
