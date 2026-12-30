function About() {
  const hash = useSection()
  const sections = {
    '#bio': { label: 'About', title: profile.name, text: profile.bio },
    '#notes': { label: 'Field notes', title: profile.headline, text: profile.note },
    '#gear': { label: 'Camera bag', title: 'My kit', text: profile.kit.join('\n') }
  }
  const current = sections[hash] || sections['#bio']
  return h(TextPage, current,
    Object.entries(sections).map(([url, section]) =>
      h('a', { key: url, href: url, 'aria-current': section === current ? 'page' : undefined }, section.label)),
    h('a', { href: '/contact' }, 'Say hello'))
}
root.render(h(About))
