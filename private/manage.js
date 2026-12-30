function AvailabilityForm({ close }) {
  const [status, setStatus] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [message, report] = React.useState('Loading…')

  React.useEffect(function loadStatus() {
    request('/api/availability').then(result => {
      setStatus(result.status)
      report('')
    }).catch(() => report('Could not load availability. Go back and reopen to retry.'))
  }, [])

  async function save(event) {
    event.preventDefault()
    setBusy(true)
    try {
      await request('/api/availability', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
      report('Saved. Refresh the homepage to see the change.')
    } catch {
      report('Could not save. Check your database connection and write access.')
    } finally {
      setBusy(false)
    }
  }

  return h('form', { onSubmit: save },
    h('h2', null, 'Booking status'),
    h('label', null, 'Availability',
      h('select', { value: status, disabled: busy || !status, onChange: event => {
        setStatus(event.target.value)
        report('')
      } },
        !status && h('option', { value: '' }, 'Choose status'),
        h('option', { value: 'available' }, 'Available'),
        h('option', { value: 'enquiries' }, 'Enquiries only'),
        h('option', { value: 'unavailable' }, 'Unavailable'))),
    h('small', { role: 'status' }, message),
    h('footer', null,
      h('button', { type: 'button', onClick: close, disabled: busy }, 'Back'),
      h('button', { type: 'submit', disabled: busy || !status }, busy ? 'Saving…' : 'Save')))
}

function EditorForm({ files, selected, save, cancel, busy }) {
  const [step, setStep] = React.useState(0)
  const pairs = [['filename', 'title'], ['category', 'alt'], ['order', 'caption']]
  const names = { filename: 'Image file', title: 'Title', category: 'Category',
    alt: 'Alt text', order: 'Display order', caption: 'Caption' }
  const limits = { title: 80, category: 40, alt: 200, caption: 500 }
  function field(name) {
    const props = { name, defaultValue: selected[name] ?? '', required: name !== 'caption' }
    if (name === 'filename') {
      if (!files.includes(props.defaultValue)) props.defaultValue = ''
      return h('select', props, h('option', { value: '' }, 'Choose a file'),
        files.map(file => h('option', { key: file }, file)))
    }
    if (name === 'order') return h('input', { ...props, type: 'number', min: 0, defaultValue: selected.order ?? 0 })
    return h(name === 'caption' ? 'textarea' : 'input', { ...props, maxLength: limits[name] })
  }
  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    for (const name of pairs[step]) {
      if (!form.elements[name].reportValidity()) return
    }
    if (step < 2) return setStep(step + 1)
    const photo = Object.fromEntries(new FormData(form))
    photo.order = Number(photo.order)
    save(photo)
  }
  return h('form', { onSubmit: submit, noValidate: true },
    h('h2', null, selected._id ? 'Edit photo' : 'Add photo', ' · ', step + 1, '/3'),
    pairs.map((pair, i) => h('div', { key: i, hidden: step !== i },
      pair.map(name => h('label', { key: name }, names[name], field(name))))),
    h('footer', null,
      h('button', { type: 'button', onClick: cancel, disabled: busy }, 'Cancel'),
      step > 0 && h('button', { type: 'button', onClick: () => setStep(step - 1) }, 'Back'),
      h('button', { type: 'submit', disabled: busy }, step < 2 ? 'Next' : 'Save')))
}

function Manager() {
  const [editingStatus, showStatus] = React.useState(false)
  const [files, setFiles] = React.useState([])
  const [photos, setPhotos] = React.useState([])
  const [selected, select] = React.useState(null)
  const [message, report] = React.useState('Loading…')
  const [busy, setBusy] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const { height } = useWindowSize()
  const size = Math.max(1, Math.floor((height - 228) / 90))
  const total = Math.ceil(photos.length / size)
  const page = Math.max(0, Math.min(Math.floor(index / size), total - 1))
  const visible = photos.slice(page * size, (page + 1) * size)

  async function refresh() {
    setFiles(await request('/api/files'))
    setPhotos(await request('/api/photos'))
  }
  function load() {
    refresh().then(() => report('')).catch(error => report(error.message))
  }
  React.useEffect(load, [])

  function edit(photo) {
    select(photo)
    report('')

  }
  async function change(method, id, photo) {
    setBusy(true)
    try {
      const options = { method }
      if (photo) {
        options.headers = { 'Content-Type': 'application/json' }
        options.body = JSON.stringify(photo)
      }
      await request('/api/photos' + (id ? '/' + id : ''), options)
      select(null)
      setIndex(0)
      report(method === 'DELETE' ? 'Record deleted. File kept.' : 'Saved.')
      await refresh()
    } catch (error) {
      report(error.message + ' Reload the list before trying again.')
    } finally {
      setBusy(false)
    }
  }
  function save(photo) {
    change(selected._id ? 'PUT' : 'POST', selected._id, photo)
  }
  function remove(photo) {
    if (confirm('Remove “' + photo.title + '” from the gallery? The file will stay.')) {
      change('DELETE', photo._id)
    }
  }
  return h('main', { className: 'page editor' },
    h('header', null, h('a', { href: '/' }, '← Home'), h('a', { href: '/work' }, 'View gallery')),
    editingStatus ? h(AvailabilityForm, { close: () => showStatus(false) }) :
    selected ? h(EditorForm, { files, selected, save, cancel: () => edit(null), busy }) :
      h('section', { className: 'records' },
        h('header', null,
          h('button', { onClick: () => edit({}), disabled: busy }, 'Add photo'),
          h('button', { onClick: () => showStatus(true), disabled: busy }, 'Availability'),
          h('button', { onClick: load, disabled: busy }, 'Reload list')),
        visible.map(photo => h('div', { className: 'entry', key: photo._id },
          h(Picture, { photo }),
          h('span', { title: photo.title }, photo.order + ' · ' + photo.title),
          h('button', { disabled: busy, onClick: () => edit(photo) }, 'Edit'),
          h('button', { disabled: busy, onClick: () => remove(photo) }, 'Delete'))),
        !photos.length && h('p', null, 'Copy files into public/photos and reload the list.'),
        h(Pager, { page, total, change: n => setIndex(n * size) })),
    !editingStatus && h('small', { role: 'status' }, message))
}
root.render(h(Manager))
