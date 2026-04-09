/**
 * Bài 14.2: String Parsing
 */

/**
 * Parse query string từ URL hoặc chuỗi query
 * @param {string} url
 * @returns {Object}
 */
function parseQueryString(url) {
  if (typeof url !== 'string') return {};
  // If there's no '?', treat as no query string
  if (!url.includes('?')) return {};
  const q = url.split('?')[1] || '';
  if (!q) return {};
  return q.replace(/^\?/, '').split('&').filter(Boolean).reduce((acc, pair) => {
    const [rawKey, rawVal] = pair.split('=');
    const key = decodeURIComponent(rawKey || '');
    const val = rawVal === undefined ? '' : decodeURIComponent(rawVal);
    acc[key] = val;
    return acc;
  }, {});
}

/**
 * Build query string từ object params
 * @param {Object} params
 * @returns {string}
 */
function buildQueryString(params) {
  if (!params || typeof params !== 'object') return '';
  const parts = [];
  for (const key of Object.keys(params)) {
    const val = params[key];
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(val))}`);
  }
  return parts.length ? `?${parts.join('&')}` : '';
}

/**
 * Tokenize mathematical expression into array of tokens
 * Supports numbers (including decimals), operators, and parentheses
 * @param {string} expr
 * @returns {Array<string|number>}
 */
function tokenize(expression) {
  if (typeof expression !== 'string') return [];
  const tokens = [];
  const re = /\s*([0-9]*\.?[0-9]+|\+|\-|\*|\/|\^|\(|\))\s*/g;
  let m;
  while ((m = re.exec(expression)) !== null) {
    const t = m[1];
    if (/^[0-9]/.test(t)) tokens.push(Number(t)); else tokens.push(t);
  }
  return tokens;
}

/**
 * Simple template parser replacing {{key}} with values from data
 * Supports nested keys like a.b.c
 * @param {string} template
 * @param {Object} data
 * @returns {string}
 */
function parseTemplate(template, data = {}) {
  if (typeof template !== 'string') return '';
  return template.replace(/{{\s*([^}]+)\s*}}/g, (_, path) => {
    const keys = path.split('.').map(k => k.trim());
    let cur = data;
    for (const k of keys) {
      if (cur == null) return '';
      cur = cur[k];
    }
    return cur == null ? '' : String(cur);
  });
}

module.exports = {
  parseQueryString,
  buildQueryString,
  tokenize,
  parseTemplate
};
