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
