(function () {
  'use strict';
  const routes = {
  "hero": "index.html",
  "about": "about.html",
  "resume": "about.html#resume",
  "skills": "about.html",
  "portfolio": "research.html",
  "services": "research.html#services",
  "publications": "publications.html",
  "testimonials": "news.html",
  "beyond-the-lab": "beyond-the-lab.html",
  "contact": "contact.html"
};
  function followLegacySection() {
    const path = location.pathname.split('/').pop();
    const key = location.hash.slice(1);
    if ((path === '' || path === 'index.html') && key && key !== 'hero' && routes[key]) {
      const target = routes[key].split('#')[0];
      location.replace(target + '#' + key);
    }
  }
  followLegacySection();
  window.addEventListener('hashchange', followLegacySection);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.querySelector('#header.header-show')) {
      document.querySelector('.header-toggle').click();
      document.querySelector('.header-toggle').focus();
    }
  });
})();
