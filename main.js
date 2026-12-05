(() => {
  const button = document.getElementById('language');
  function setLanguage(language) {
    const chinese = language === 'zh';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(element => {
      element.textContent = element.dataset[chinese ? 'zh' : 'en'];
    });
    button.textContent = chinese ? 'English' : '中文';
    button.setAttribute('aria-label', chinese ? 'Switch to English' : 'Switch to Chinese');
    document.querySelector('nav').setAttribute('aria-label', chinese ? '主导航' : 'Main navigation');
    try { localStorage.setItem('homepage-language', language); } catch { /* Storage is optional. */ }
  }
  let language = 'en';
  try { language = localStorage.getItem('homepage-language') === 'zh' ? 'zh' : 'en'; } catch { /* English remains the default. */ }
  setLanguage(language);
  button.addEventListener('click', () => setLanguage(document.documentElement.lang === 'en' ? 'zh' : 'en'));
})();
