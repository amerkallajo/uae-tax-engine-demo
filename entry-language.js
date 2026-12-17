// Explicit portfolio links take precedence over a previous visit. Let the
// existing language picker keep control when no supported language is requested.
(() => {
  const language = new URLSearchParams(location.search).get('lang');
  if (language !== 'ar' && language !== 'en') return;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  try {
    localStorage.setItem('ct_language', language);
  } catch {
    // Don't prevent the app from loading when browser storage is disabled.
  }
})();
