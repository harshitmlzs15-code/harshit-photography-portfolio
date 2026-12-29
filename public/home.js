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

