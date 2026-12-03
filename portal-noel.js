/* A one-off 2026 theme. The cutoffs are midnight in Türkiye, not the visitor's timezone. */
(() => {
  const startsAt = Date.parse('2026-12-03T00:00:00+03:00');
  const endsAt = Date.parse('2027-01-01T00:00:00+03:00');
  let timer;

  function syncNoel() {
    clearTimeout(timer);
    const now = Date.now();
    document.documentElement.toggleAttribute('data-portal-noel', now >= startsAt && now < endsAt);
    if (now >= endsAt) return;
    const next = now < startsAt ? startsAt : endsAt;
    timer = setTimeout(syncNoel, Math.min(next - now, 6 * 60 * 60 * 1000));
  }

  syncNoel();
  window.addEventListener('pageshow', syncNoel);
  window.addEventListener('focus', syncNoel);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncNoel();
  });
})();
