function Card({ photo }) {
  return h('a', { href: photoLink(photo), title: photo.title },
    h(Picture, { photo }), h('span', null, photo.title))
}

function Gallery({ data }) {
  const { width, height } = useWindowSize()
  const columns = width >= 920 ? 3 : width >= 540 ? 2 : 1
  const rows = Math.max(1, Math.min(3, Math.floor((height - 160) / 205)))
  const capacity = rows * columns
  const [start, setStart] = React.useState(0)
  const page = Math.floor(start / capacity)
  const total = Math.ceil(data.length / capacity)
  const items = data.slice(page * capacity, (page + 1) * capacity)
  const style = { '--cols': Math.min(columns, data.length), '--rows': Math.min(rows, Math.ceil(data.length / columns)) }
  return h('section', { className: 'album' },
    h('div', { className: 'gallery', style },
      items.map(photo => h(Card, { key: photo._id, photo }))),
    h(Pager, { page, total, change: number => setStart(number * capacity) }))
}

function Frame({ data }) {
  return h('article', { className: 'spread' },
    h('figure', null,
      h(Picture, { photo: data }),
      h('figcaption', null, h('h1', null, data.title))),
    h(Story, { photo: data }))
}

const id = new URLSearchParams(location.search).get('id')
const single = id !== null
const path = single ? '/' + (/^[a-f0-9]{24}$/i.test(id) ? id : 'invalid') : ''
root.render(h('main', { className: single ? 'viewer' : 'page works-page' },
  single ? h('header', null,
    h('a', { href: '/work' }, '← Back to gallery'),
    h('a', { href: '/', 'aria-label': 'Harxhitt home' },
      h('img', { src: '/assets/Harxhitt-White.svg', alt: '' }))) :
    h('a', { href: '/' }, '← Home'),
  !single && h('h1', null, 'Selected frames'),
  h(Collection, { url: '/api/photos' + path, view: single ? Frame : Gallery })))
