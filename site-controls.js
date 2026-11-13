(() => {
  const root = document.documentElement;
  const translations = {
    en: {
      home_hello: 'Hello,', home_welcome: 'Welcome to Mathéo Paganardi’s website', home_where: 'Where would you like to go?', home_about: 'Learn a little more about me', home_explore: 'Explore my projects', home_go: 'Visit site',
      contact_back: 'Back', contact_email: 'Email*:', contact_name: 'First and last name*:', contact_phone: 'Phone number:', contact_message: 'Your message:', contact_consent: 'By checking this box, you agree to receive a reply.', contact_submit: 'Send',
      nav_about: 'About me', nav_experiences: 'My experience', nav_contact: 'Contact me', nav_projects: 'My projects',
      footer_links: 'Useful links', footer_home: 'Home', footer_contact: 'Contact',
      portfolio_intro: 'About me', portfolio_more: 'Learn more', portfolio_skills: 'Key skills', portfolio_experiences: 'My experience:'
    }
  };
  function applyTheme(theme) {
    const light = theme === 'Light';
    root.classList.toggle('light_theme', light);
    root.classList.toggle('dark_theme', !light);
    const btn = document.getElementById('themeBtn');
    if (btn) btn.innerHTML = `<i class="fa-solid fa-${light ? 'moon' : 'sun'}"></i>`;
    const logo = document.getElementById('footer_logo');
    if (logo) logo.src = light ? '/images/Logo/Logo_black_transparent_M.png' : '/images/Logo/Logo_white_transparent_M.png';
    const homeLogo = document.getElementById('logo');
    const homeLogoText = document.getElementById('logo_text');
    if (homeLogo) homeLogo.src = light ? './images/Logo/Logo_black_transparent_M.png' : './images/Logo/Logo_white_transparent_M.png';
    if (homeLogoText) homeLogoText.src = light ? './images/Logo/text/Logo_black_x1.png' : './images/Logo/text/Logo_white_x1.png';
  }
  function applyLanguage(language) {
    root.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      node.textContent = language === 'en' ? (translations.en[key] || node.dataset.fr) : node.dataset.fr;
    });
    document.querySelectorAll('[data-i18n-value]').forEach(node => {
      const key = node.dataset.i18nValue;
      node.value = language === 'en' ? (translations.en[key] || node.dataset.fr) : node.dataset.fr;
    });
    const button = document.getElementById('languageBtn');
    if (button) button.textContent = language === 'en' ? 'FR' : 'EN';
    if (location.pathname.includes('/portfolio')) {
      const set = (selector, values) => document.querySelectorAll(selector).forEach((node, index) => {
        if (!values[index]) return;
        node.dataset.fr ||= node.textContent.trim();
        node.textContent = language === 'en' ? values[index] : node.dataset.fr;
      });
      set('#actual_status', ['Student']);
      set('.infoRightContaine > p', ['My name is Mathéo Paganardi and I am passionate about computer science. I enjoy exploring different fields and building my own projects — including this website.']);
      set('.info_card_title', ['Who is Mathéo PAGANARDI?', 'What motivates me?', 'My passion?', 'My future: AI', 'My ecosystem']);
      set('.info_card_content', [
        'I grew up in Mauritius and now live in France to study computer science.',
        'I am fascinated by how technology can solve real-world problems and bring ideas to life.',
        'Exploring computer science, from software to hardware, and bringing my projects to life.',
        'Artificial intelligence is the field that interests me most, and where I want to build deep expertise.',
        'I work with both Windows and Linux — with a preference for Debian 12.'
      ]);
      set('.expTitle', ['Internship — The Hydrogene Journey 2.0', 'Self-taught', 'Webmaster', 'Sales assistant', 'Observation internship', 'Observation internship', 'Carpenter and welder']);
      set('.expBlock p', [
        'Team management, electronics, and web and mobile development.',
        'I learned through online documentation, observing more experienced people and applying their approaches to my own projects.',
        'Full e-commerce website maintenance: content, prices and photos updates, plus front-end and back-end optimisation.',
        'Customer welcome and advice, computer equipment sales and technical support.',
        'Following the full website-creation process, from mock-up design to front-end and back-end development.',
        'Observing how a collaborative project works, from administration to field operations.',
        'Learning manual work alongside a professional, then progressively gaining autonomy on paid projects.'
      ]);
    }
  }
  window.siteControls = { applyTheme, applyLanguage };
  applyTheme(localStorage.getItem('theme') || 'Dark');
  applyLanguage(localStorage.getItem('language') || 'fr');
  document.addEventListener('click', event => {
    if (event.target.closest('#themeBtn')) {
      const next = root.classList.contains('light_theme') ? 'Dark' : 'Light';
      localStorage.setItem('theme', next); applyTheme(next);
    }
    if (event.target.closest('#languageBtn')) {
      const next = (localStorage.getItem('language') || 'fr') === 'fr' ? 'en' : 'fr';
      localStorage.setItem('language', next); applyLanguage(next);
    }
  });
  document.addEventListener('footer:loaded', () => { applyTheme(localStorage.getItem('theme') || 'Dark'); applyLanguage(localStorage.getItem('language') || 'fr'); });
})();
