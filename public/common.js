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
  if (icon) icon.href = light ? '/assets/H-Black.svg' : '/assets/H-White.svg'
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
