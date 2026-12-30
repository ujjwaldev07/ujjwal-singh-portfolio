// This file handles rendering and interactions. Personal information lives in profile.js.
(() => {
  const p = PROFILE;
  const byId = id => document.getElementById(id);
  const put = (id, value) => { const node = byId(id); if (node) node.textContent = value; };
  const el = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const tags = items => {
    const group = el('div', 'tags');
    items.forEach(item => group.append(el('span', '', item)));
    return group;
  };
  const linkAll = (selector, url) => document.querySelectorAll(selector).forEach(a => {
    if (!url) { a.hidden = true; return; }
    a.href = url;
    if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  });
  document.title = p.name + ' — Developer Portfolio';
  put('brand-initials', p.initials);
  put('brand-name', p.name);
  const name = byId('hero-name');
  name.replaceChildren(document.createTextNode(p.name), el('span', '', '.'));
  put('hero-role', p.role);
  put('hero-headline', p.headline);
  put('hero-description', p.intro);
  put('availability', p.availability);
  put('avatar', p.initials);
  if (p.photo) {
    const img = el('img');
    img.alt = p.name;
    img.src = p.photo;
    img.addEventListener('error', () => put('avatar', p.initials));
    byId('avatar').replaceChildren(img);
  }
  put('panel-name', p.name);
  put('panel-role', p.role);
  put('profile-location', p.location);
  put('education-label', p.educationLabel);
  put('contact-intro', p.contactIntro);
  p.coreStack.forEach(item => byId('core-stack').append(el('span', '', item)));
  p.focus.forEach(item => byId('focus-list').append(el('li', '', item)));
  put('about-text', p.about);
  put('approach-text', p.approach);
  put('contact-email', p.email);
  put('footer-name', p.name);
  put('year', new Date().getFullYear());
  linkAll('[data-github]', p.github);
  linkAll('[data-linkedin]', p.linkedin);
  linkAll('[data-email]', p.email ? 'mailto:' + p.email : '');
  linkAll('[data-resume]', p.resumeFile || 'resume.html');
  if (!p.email) byId('copy-email').hidden = true;

  p.skills.forEach(skill => {
    const card = el('article', 'skill-card');
    card.append(el('h3', '', skill.title), el('p', '', skill.description), tags(skill.items));
    byId('skills-grid').append(card);
  });

  const categories = ['All', ...new Set(p.projects.map(x => x.category))];
  let current = 'All';
  const filterBox = byId('project-filters');
  const renderProjects = () => {
    const selected = p.projects.filter(x => current === 'All' || x.category === current);
    byId('projects-grid').replaceChildren();
    put('project-count', selected.length + (selected.length === 1 ? ' project' : ' projects'));
    for (const project of selected) {
      const card = el('article', 'project-card');
      card.append(el('p', 'project-category', project.category), el('h3', '', project.name), el('p', 'project-subtitle', project.subtitle), el('p', 'project-description', project.description), tags(project.stack));
      const details = el('details');
      details.append(el('summary', '', 'Project details'));
      const list = el('ul');
      project.highlights.forEach(item => list.append(el('li', '', item)));
      details.append(list);
      card.append(details);
      if (project.url) {
        const a = el('a', 'project-url', 'View source code');
        a.href = project.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        card.append(a);
      }
      byId('projects-grid').append(card);
    }
    filterBox.querySelectorAll('button').forEach(btn => btn.setAttribute('aria-pressed', String(btn.textContent === current)));
  };
  for (const category of categories) {
    const btn = el('button', 'filter', category);
    btn.type = 'button';
    btn.addEventListener('click', () => { current = category; renderProjects(); });
    filterBox.append(btn);
  }
  renderProjects();

  const timeline = (id, entries) => {
    entries.forEach(item => {
      const row = el('article', 'timeline-item');
      row.append(el('p', 'timeline-period', item.period), el('h3', '', item.degree || item.title), el('p', '', item.institution || item.organization || ''));
      byId(id).append(row);
    });
  };
  timeline('education-list', p.education);
  for (const section of ['experience', 'certifications']) {
    if (p[section] && p[section].length) {
      byId(section).hidden = false;
      timeline(section + '-list', p[section]);
    }
  }

  const menu = byId('menu-toggle'), nav = byId('nav-links');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  byId('copy-email').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(p.email);
      put('copy-status', 'Email copied.');
    } catch {
      put('copy-status', 'Copy unavailable. Select the email address to copy it.');
    }
  });

  if ('IntersectionObserver' in window) {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }), { threshold: .03 });
      document.querySelectorAll('.reveal').forEach(node => {
        if (node.getBoundingClientRect().top > window.innerHeight) node.classList.add('will-reveal');
        observer.observe(node);
      });
    }
    const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      }
    }), { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main section[id]').forEach(node => { if (!node.hidden) navObserver.observe(node); });
  }
})();
