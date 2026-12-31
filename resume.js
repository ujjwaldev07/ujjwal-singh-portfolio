(() => {
  const p = PROFILE;
  const root = document.getElementById('resume');
  const make = (tag, text, cls) => { const x = document.createElement(tag); if (text) x.textContent = text; if (cls) x.className = cls; return x; };
  document.title = 'Resume — ' + p.name;
  root.append(make('h1', p.name), make('p', p.role, 'resume-role'));
  const contacts = make('div', '', 'resume-contacts');
  [p.location, p.email, p.github, p.linkedin].filter(Boolean).forEach(v => contacts.append(make('span', v)));
  root.append(contacts, make('h2', 'Professional Summary'), make('p', p.intro), make('h2', 'Technical Skills'));
  p.skills.forEach(s => root.append(make('p', s.title + ': ' + s.items.join(', '))));
  root.append(make('h2', 'Projects'));
  p.projects.forEach(project => {
    const group = make('article', '', 'resume-project');
    group.append(make('h3', project.name + ' — ' + project.subtitle), make('p', project.stack.join(' • ')), make('p', project.description));
    const list = make('ul');
    project.highlights.forEach(h => list.append(make('li', h)));
    group.append(list); root.append(group);
  });
  root.append(make('h2', 'Education'));
  p.education.forEach(e => root.append(make('h3', e.degree), make('p', e.institution + ' | ' + e.period)));
  for (const [key, title] of [['experience','Experience'],['certifications','Certifications']]) {
    if (p[key]?.length) {
      root.append(make('h2', title));
      p[key].forEach(e => root.append(make('h3', e.title), make('p', [e.organization || e.institution, e.period].filter(Boolean).join(' | '))));
    }
  }
  document.getElementById('print-resume').addEventListener('click', () => window.print());
})();
