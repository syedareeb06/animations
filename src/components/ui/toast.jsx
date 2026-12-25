function showLocalToast(opts = {}) {
  if (typeof document === 'undefined') return 'toast';
  const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  let host = document.getElementById('local-toast-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'local-toast-host';
    host.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999;display:flex;flex-direction:column;gap:8px;max-width:320px;';
    document.body.appendChild(host);
  }
  const el = document.createElement('div');
  el.id = id;
  const tone = opts.type === 'error' ? '#ef4444' : opts.type === 'success' ? '#22c55e' : '#38bdf8';
  el.style.cssText = `background:#0f172a;color:#f8fafc;border:1px solid ${tone};border-radius:10px;padding:10px 14px;font-size:12px;box-shadow:0 12px 30px rgba(0,0,0,0.45);transition:opacity 0.2s ease;`;
  el.innerHTML = `<div style="font-weight:700">${opts.title || 'Notification'}</div>${opts.description ? `<div style="opacity:0.8;margin-top:2px">${opts.description}</div>` : ''}`;
  host.appendChild(el);
  const ms = typeof opts.timeout === 'number' ? opts.timeout : 2800;
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 220);
  }, ms);
  return id;
}

function makeManager() {
  return {
    add: (opts) => showLocalToast(opts),
    update: () => {},
    close: (id) => {
      if (typeof document !== 'undefined' && id) document.getElementById(id)?.remove();
    },
    promise: (promise, opts = {}) => {
      const id = showLocalToast(typeof opts.loading === 'object' ? opts.loading : { title: opts.loading || 'Loading…' });
      Promise.resolve(promise)
        .then((res) => {
          document.getElementById(id)?.remove();
          const s = typeof opts.success === 'function' ? opts.success(res) : opts.success;
          showLocalToast(typeof s === 'object' ? { ...s, type: 'success' } : { title: s || 'Done!', type: 'success' });
        })
        .catch((err) => {
          document.getElementById(id)?.remove();
          const e = typeof opts.error === 'function' ? opts.error(err) : opts.error;
          showLocalToast(typeof e === 'object' ? { ...e, type: 'error' } : { title: e || 'Failed', type: 'error' });
        });
      return promise;
    },
  };
}

export const toastManager = makeManager();
export const anchoredToastManager = makeManager();
