(() => {
  if (location.protocol === 'http:' && ['yan-dong.top', 'www.yan-dong.top'].includes(location.hostname)) {
    const secure = new URL(location.href);
    secure.protocol = 'https:';
    location.replace(secure.href);
    return;
  }
  if (!['http:', 'https:'].includes(location.protocol) || navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const base = new URL('.', document.currentScript.src);
  if (base.origin !== location.origin || !location.pathname.startsWith(base.pathname) || !crypto.randomUUID) return;
  const onGitHubPages = ['https://yan-dong.top', 'https://www.yan-dong.top'].includes(base.origin);
  const collectorBase = onGitHubPages ? 'https://yandong-jing-materials.storm-breakerjj.chatgpt.site/' : base;
  const page = '/' + location.pathname.slice(base.pathname.length)
    .replace(/(?:^|\/)index(?:\.html)?\/?$/, '').replace(/\.html\/?$/, '').replace(/\/$/, '');
  if (page === '/statistics' || window.__jingVisitSent) return;

  function browserForToday() {
    const day = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
    const key = 'jing-visit-day';
    try {
      const stored = (localStorage.getItem(key) || '').split('|');
      if (stored[0] === day && /^[0-9a-f-]{36}$/i.test(stored[1])) return stored[1];
      const value = crypto.randomUUID();
      localStorage.setItem(key, day + '|' + value);
      return value;
    } catch {
      return null;
    }
  }

  async function track() {
    if (document.visibilityState !== 'visible' || window.__jingVisitSent) return;
    window.__jingVisitSent = true;
    document.removeEventListener('visibilitychange', track);
    let browser = null;
    try {
      browser = navigator.locks
        ? await navigator.locks.request('jing-visit-day', browserForToday)
        : browserForToday();
    } catch {
      browser = browserForToday();
    }
    const payload = { page, id: crypto.randomUUID(), browser };
    fetch(new URL('api/traffic/view', collectorBase), {
      method: 'POST', credentials: onGitHubPages ? 'omit' : 'same-origin', mode: onGitHubPages ? 'cors' : 'same-origin',
      headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify(payload),
    }).catch(() => {});
  }

  if (document.visibilityState === 'visible') track();
  else document.addEventListener('visibilitychange', track);
})();
