const email = profile.email.trim()
root.render(h('main', { className: 'page' },
  h('a', { href: '/' }, '← Home'),
  h('article', null,
    h('small', null, profile.name),
    h('h1', null, 'Let’s work together'),
    h('p', null, 'Landscape · Portrait · Street · Nature'),
    email ? h('a', { href: 'mailto:' + email }, email) : h('p', null, 'Contact details coming soon'),
    h(Socials), h('a', { href: '/work' }, 'View my work'))))
