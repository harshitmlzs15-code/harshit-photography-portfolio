function Card({ photo }) {
  return h('a', { href: photoLink(photo) },
    h(Picture, { photo }), h('span', null, photo.title))
}

function Gallery({ data }) {
  return h('div', { className: 'gallery' },
    data.map(photo => h(Card, { key: photo._id, photo })))
}

// CSS flows excess lines into side-by-side columns. Show one column at a time.
function Story({ photo }) {
  const text = React.useRef(null)
  const [page, setPage] = React.useState(0)
  const [count, setCount] = React.useState(1)
  const [width, setWidth] = React.useState(0)

  React.useEffect(function measureCaption() {
    const paragraph = text.current
    function measure() {
      if (!paragraph.clientWidth) return
      const pages = Math.max(1, Math.round(paragraph.scrollWidth / paragraph.clientWidth))
      setCount(pages)
      setWidth(paragraph.getBoundingClientRect().width)
      setPage(current => Math.min(current, pages - 1))
    }
    function resetLayout() {
      setPage(0)
      setCount(1)
      requestAnimationFrame(measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(paragraph)
    window.addEventListener('resize', resetLayout)
    document.fonts.ready.then(resetLayout)
    return function cleanup() {
      observer.disconnect()
      window.removeEventListener('resize', resetLayout)
    }
  }, [photo.caption])

  React.useEffect(function showPage() {
    text.current.scrollLeft = page * width
  }, [page, count, width])

  return h('section', { className: count > 1 ? 'story paged' : 'story', 'aria-label': 'Photograph caption' },
    h('small', null, photo.category),
    h('p', { ref: text }, photo.caption),
    count > 1 && h('div', { className: 'story-pages' },
      h('button', { disabled: page === 0, onClick: () => setPage(page - 1),
        'aria-label': 'Previous caption page' }, '←'),
      h('span', { 'aria-live': 'polite' }, (page + 1) + ' / ' + count),
      h('button', { disabled: page === count - 1, onClick: () => setPage(page + 1),
        'aria-label': 'Next caption page' }, '→')))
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
root.render(h('main', { className: single ? 'viewer' : 'page' },
  single ? h('header', null,
    h('a', { href: '/work' }, '← Back to gallery'),
    h('a', { href: '/', 'aria-label': 'Harxhitt home' },
      h('img', { src: '/assets/Harxhitt-White.svg', alt: '' }))) :
    h('a', { href: '/' }, '← Home'),
  !single && h('h1', null, 'Selected frames'),
  h(Collection, { url: '/api/photos' + path, view: single ? Frame : Gallery })))
