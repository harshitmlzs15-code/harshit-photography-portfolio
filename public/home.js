function Clock() {
  const [now, setNow] = React.useState(new Date())
  React.useEffect(function startClock() {
    const timer = setInterval(function tick() { setNow(new Date()) }, 1000)
    return function stopClock() { clearInterval(timer) }
  }, [])
  const day = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][now.getDay()]
  return h('time', null, h('small', null, day), now.toTimeString().slice(0, 8).split('').map((digit, i) => h('span', { key: i }, digit)))
}

function Identity({ light }) {
  return h('section', { className: 'tile identity' },
    h('header', null, h('img', { className: 'mark', alt: 'Harxhitt', src: light ? '/assets/Harxhitt-Black.svg' : '/assets/Harxhitt-White.svg' }), h(Clock)),
    h('h1', null, profile.intro.map(line => h('span', { key: line }, line))),
    h('nav', null, h('a', { href: '/work' }, 'Gallery'),
      h('a', { href: '/contact' }, 'Contact'),
      h('a', { href: 'mailto:' + profile.email }, 'Email'),
      h('a', { href: '/about#gear' }, 'Kit'),
      h(Socials)))
}

function LinkTile({ label, title, href, styleName, children }) {
  return h('a', { className: 'tile ' + styleName, href },
    h('small', null, label), title && h('span', null, title),
    h('i', { 'aria-hidden': true }, styleName.startsWith('status') ? '+' : ''), children)
}

function Recent({ data }) {
  return h('div', { className: 'strip' }, data.slice(0, 3).map(photo =>
    h('a', { key: photo._id, href: photoLink(photo), 'aria-label': photo.title },
      h(Picture, { photo }))))
}

function Home() {
  const status = useAvailability()
  const labels = { available: 'Available', enquiries: 'Enquiries', unavailable: 'Unavailable',
    loading: 'Checking…', unknown: 'Contact me' }
  const [light, toggle] = useLightMode()
  const [panel, show] = React.useState('Home')
  return h('main', { className: 'stage', 'data-panel': panel },
    h('div', { className: 'panels' }, ['Home', 'Explore', 'Notes'].map(name =>
      h('button', { key: name, 'aria-pressed': panel === name, onClick: () => show(name) }, name))),
    h('div', { className: 'rim' },
      h('div', { className: 'top' },
        h(Identity, { light }),
        h('div', { className: 'middle' },
          h('div', { className: 'tile portrait' },
            h(Picture, { photo: { filename: profile.portrait, alt: profile.portraitAlt } })),
          h(LinkTile, { label: 'Say hello', title: 'Let’s work together',
            href: '/contact', styleName: 'hello' })),
        h('div', { className: 'right' },
          h(LinkTile, { label: 'Status', title: labels[status],
            href: '/contact#status', styleName: 'status ' + status }),
          h('button', { className: 'tile theme', onClick: toggle },
            h('b', { 'aria-hidden': true }),
            light ? 'Switch to dark mode' : 'Switch to light mode'),
          h(LinkTile, { label: 'Works', title: 'View my work', href: '/work', styleName: 'works' }),
          h(LinkTile, { label: 'About', href: '/about', styleName: 'about' }))),
      h('div', { className: 'bottom' },
        h('section', { className: 'tile recent' },
          h('a', { href: '/work' }, h('small', null, 'Selected frames'), 'Recent work',
            h('i', { 'aria-hidden': true }, '')),
          h(Collection, { url: '/api/photos', view: Recent })),
        h(LinkTile, { label: 'Field notes', title: profile.headline, href: '/about#notes', styleName: 'notes' }),
        h(LinkTile, { label: 'Camera bag', title: 'My kit', href: '/about#gear', styleName: 'gear' },
          h('div', { className: 'kit' }, profile.kit.map(item => h('span', { key: item }, item)))))))
}
root.render(h(Home))
