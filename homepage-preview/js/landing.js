(function() {
  'use strict';

  // Translation map for German UI strings
  const translations = {
    de: {
      title: 'Billapp Preview',
      subtitle: '100% KOSTENLOS für Ihr Geschäft',
      ctaText: 'Jetzt anmelden'
    },
    en: {
      title: 'Billapp Preview',
      subtitle: '100% FREE for your business',
      ctaText: 'Sign up now'
    }
  };

  // Get language from localStorage or browser preference
  function getLanguage() {
    return (localStorage.getItem('lang') || navigator.language.split('-')[0]) || 'de';
  }

  // Apply translations to DOM elements
  function applyTranslations() {
    const lang = getLanguage();
    document.title = translations[lang].title;
    let h1 = document.querySelector('.landing-h1');
    let cta = document.querySelector('.landing-cta');
    if (h1) h1.textContent = translations[lang].subtitle;
    if (cta) cta.textContent = translations[lang].ctaText;
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTranslations);
  } else {
    applyTranslations();
  }

})();
