const translations = {
    en: {
      title: "SIVI GAMES",
      desc: "Website under development. We're building a new platform for gamers."
    },
    uk: {
      title: "SIVI GAMES",
      desc: "Сайт у розробці. Ми створюємо нову платформу для геймерів."
    },
    ru: {
      title: "SIVI GAMES",
      desc: "Сайт находится в разработке. Мы создаём новую платформу для геймеров."
    },
    kk: {
      title: "SIVI GAMES",
      desc: "Сайт әзірленуде. Біз ойыншыларға арналған жаңа платформаны жасаймыз."
    },
    es: {
      title: "SIVI GAMES",
      desc: "Sitio en desarrollo. Estamos construyendo una nueva plataforma para jugadores."
    }
  };
  
  function setLang(lang) {
    localStorage.setItem('lang', lang);
    document.getElementById('title').textContent = translations[lang].title;
    document.getElementById('desc').textContent = translations[lang].desc;
  }
  
  (function initLang() {
    const saved = localStorage.getItem('lang') || 'en';
    document.getElementById('lang').value = saved;
    setLang(saved);
  })();