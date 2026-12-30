const h = React.createElement
const root = ReactDOM.createRoot(document.getElementById('root'))

async function request(url, options) {
  const response = await fetch(url, options)
  if (response.status === 204) return
  const body = await response.json()
  if (!response.ok) throw new Error(body.error)
  return body
}

function Collection({ url, view }) {
  const [data, setData] = React.useState(null)
  const [error, setError] = React.useState('')

  function load() {
    setError('')
    request(url).then(setData).catch(function failed(problem) {
      setError(problem.message)
    })
  }
  React.useEffect(load, [url])
  if (error) return h('div', { role: 'alert' }, error,
    h('button', { onClick: load }, 'Retry'))
  if (!data) return h('p', { role: 'status' }, 'Loading…')
  if (data.length === 0) return h('p', null, 'No photos yet.')
  return h(view, { data })
}

function Picture({ photo }) {
  const [failed, setFailed] = React.useState(false)
  if (failed) return h('span', { className: 'missing' }, 'Image unavailable · ', photo.alt)
  return h('img', {
    src: '/assets/photos/' + encodeURIComponent(photo.filename),
    alt: photo.alt,
    onError: function unavailable() { setFailed(true) }
  })
}

function photoLink(photo) {
  return '/work?id=' + photo._id
}

function Socials() {
  return Object.entries(profile.socials).map(function link([name, url]) {
    if (!url.trim().startsWith('https://')) return null
    return h('a', { key: name, href: url }, name)
  })
}

// A page navigation creates a new React root. Keep the preference in this browser.
const themeKey = 'harxhitt-theme'
function readTheme() {
  try {
    return localStorage.getItem(themeKey) === 'light'
  } catch {
    return document.documentElement.classList.contains('light')
  }
}
function applyTheme(light) {
  document.documentElement.classList.toggle('light', light)
  const icon = document.querySelector('link[rel="icon"]')
  if (icon) icon.href = light ? '/assets/H-Black.svg?v=2' : '/assets/H-White.svg?v=2'
}
applyTheme(readTheme())

function useLightMode() {
  const [light, setLight] = React.useState(readTheme)
  React.useEffect(function syncTabs() {
    function restore() {
      const saved = readTheme()
      applyTheme(saved)
      setLight(saved)
    }
    window.addEventListener('storage', restore)
    window.addEventListener('pageshow', restore)
    return function cleanup() {
      window.removeEventListener('storage', restore)
      window.removeEventListener('pageshow', restore)
    }
  }, [])

  function toggle() {
    const next = !light
    applyTheme(next)
    setLight(next)
    try {
      localStorage.setItem(themeKey, next ? 'light' : 'dark')
    } catch {
      // In a browser with storage blocked, the current page can still switch.
    }
  }
  return [light, toggle]
}

// Pages without a switch still follow changes made in another tab.
if (location.pathname !== '/') {
  function followHome() {
    applyTheme(readTheme())
  }
  window.addEventListener('storage', followHome)
  window.addEventListener('pageshow', followHome)
}

// Keep one screen of records visible and recalculate when the window changes.
function useWindowSize() {
  const size = () => ({ width: window.innerWidth, height: window.innerHeight })
  const [viewport, update] = React.useState(size)
  React.useEffect(function watchWindow() {
    function resize() { update(size()) }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])
  return viewport
}

function Pager({ page, total, change }) {
  if (total < 2) return null
  return h('div', { className: 'pager' },
    h('button', { disabled: !page, onClick: () => change(page - 1), 'aria-label': 'Previous page' }, '←'),
    h('span', { 'aria-live': 'polite' }, (page + 1) + ' / ' + total),
    h('button', { disabled: page + 1 >= total, onClick: () => change(page + 1), 'aria-label': 'Next page' }, '→'))
}

// CSS flows excess lines into side-by-side columns. Show one column at a time.
function Story({ photo }) {
  const text = React.useRef(null)
  const [page, setPage] = React.useState(0)
  const [count, setCount] = React.useState(1)
  const [width, setWidth] = React.useState(0)

  React.useEffect(function measureCaption() {
    const paragraph = text.current
    const story = paragraph.parentElement
    const spread = story.parentElement
    function measure() {
      // Reserve the actual height of the category, including wrapped lines.
      const maxHeight = parseFloat(getComputedStyle(story).maxHeight)
      const limit = Math.min(spread.clientHeight - parseFloat(getComputedStyle(spread).paddingTop),
        maxHeight || Infinity)
      const gap = parseFloat(getComputedStyle(paragraph).marginTop)
      const room = limit - story.querySelector('small').offsetHeight - gap - 2
      const width = paragraph.getBoundingClientRect().width
      if (!width) return
      paragraph.style.maxHeight = Math.max(26, room) + 'px'
      if (paragraph.scrollWidth > width + 1) {
        // Free one row for the caption controls only when they are needed.
        paragraph.style.maxHeight = Math.max(26, room - 50) + 'px'
      }
      const pages = Math.max(1, Math.round(paragraph.scrollWidth / width))
      setWidth(width)
      setCount(pages)
      setPage(current => Math.min(current, pages - 1))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(spread)
    observer.observe(story.querySelector('small'))
    document.fonts.ready.then(measure)
    window.addEventListener('resize', measure)
    return function cleanup() {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [photo.caption])

  React.useEffect(function showPage() {
    text.current.scrollLeft = page * width
  }, [page, count, width])

  return h('section', { className: 'story', 'aria-label': photo.category || 'Caption' },
    h('small', null, photo.category),
    h('p', { ref: text }, photo.caption),
    count > 1 && h('div', { className: 'story-pages' },
      h('button', { disabled: page === 0, onClick: () => setPage(page - 1),
        'aria-label': 'Previous caption page' }, '←'),
      h('span', { 'aria-live': 'polite' }, (page + 1) + ' / ' + count),
      h('button', { disabled: page === count - 1, onClick: () => setPage(page + 1),
        'aria-label': 'Next caption page' }, '→')))
}

function useSection() {
  const [hash, setHash] = React.useState(location.hash)
  React.useEffect(function watchLinks() {
    function change() { setHash(location.hash) }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  return hash
}

// The same two columns as a photograph, with a headline in place of the frame.
function TextPage({ title, label, text, children }) {
  return h('main', { className: 'viewer feature' },
    h('header', null, h('a', { href: '/' }, '← Home'),
      h('a', { href: '/work' }, 'View my work ↗')),
    h('article', { className: 'spread' },
      h('h1', null, title),
      h(Story, { key: label, photo: { category: label, caption: text } })),
    h('nav', { 'aria-label': 'Related links' }, children))
}

// Never advertise open bookings if the database cannot be reached.
function useAvailability() {
  const [status, setStatus] = React.useState('loading')
  React.useEffect(function watchStatus() {
    let active = true
    async function load() {
      try {
        const result = await request('/api/availability')
        if (active) setStatus(result.status)
      } catch {
        if (active) setStatus('unknown')
      }
    }
    load()
    const timer = setInterval(load, 60000)
    window.addEventListener('focus', load)
    return function stop() {
      active = false
      clearInterval(timer)
      window.removeEventListener('focus', load)
    }
  }, [])
  return status
}
