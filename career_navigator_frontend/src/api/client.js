const API_BASE = process.env.REACT_APP_API_BASE;
const USE_MOCK = !API_BASE || process.env.REACT_APP_USE_MOCK === 'true' || process.env.USE_MOCK === 'true';

// PUBLIC_INTERFACE
export function apiGet(path) {
  if (USE_MOCK) {
    return Promise.reject(new Error('MOCK_MODE')); // handled by services to switch to mocks
  }
  const base = API_BASE?.replace(/\/+$/,'') || '';
  const url = `${base}${path}`;
  return fetch(url).then(r => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  });
}

// PUBLIC_INTERFACE
export function apiPost(path, body) {
  if (USE_MOCK) {
    return Promise.reject(new Error('MOCK_MODE'));
  }
  const base = API_BASE?.replace(/\/+$/,'') || '';
  const url = `${base}${path}`;
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  }).then(r => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  });
}

export const isMock = USE_MOCK;
