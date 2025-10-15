
/**
 * @param {string} id 
 * @param {boolean} show 
 */
function setLoading(id, show) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = show ? "block" : "none";
}

/**
 * @param {string} containerId
 * @param {string} html
 */
function renderHTML(containerId, html) {
  const c = document.getElementById(containerId);
  if (c) c.innerHTML = html;
}

/**
 * @param {string} tag
 * @param {string} classes
 */
function el(tag, classes) {
  const e = document.createElement(tag);
  if (classes) e.className = classes;
  return e;
}