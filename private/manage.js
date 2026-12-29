function EditorForm({ files, selected, save, cancel, busy }) {
  function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const photo = Object.fromEntries(fields)
    photo.order = Number(photo.order)
    save(photo)
  }

  function field(name, label, maxLength) {
    return h('label', null, label,
      h(name === 'caption' ? 'textarea' : 'input', {
        name, maxLength, defaultValue: selected[name] || '', required: name !== 'caption'
      }))
  }

  const filename = files.includes(selected.filename) ? selected.filename : ''
  return h('form', { onSubmit: submit },
    h('h2', null, selected._id ? 'Edit photo' : 'Add photo'),
    h('label', null, 'Image file',
      h('select', { name: 'filename', required: true, defaultValue: filename },
        h('option', { value: '' }, 'Choose a file'),
        files.map(file => h('option', { key: file }, file)))),
    field('title', 'Title', 80), field('category', 'Category', 40),
    field('alt', 'Alt text', 200), field('caption', 'Caption', 500),
    h('label', null, 'Display order',
      h('input', { type: 'number', name: 'order', min: 0, required: true, defaultValue: selected.order || 0 })),
    h('button', { disabled: busy }, 'Save'),
    selected._id && h('button', { type: 'button', onClick: cancel, disabled: busy }, 'Cancel'))
}

function Manager() {
  const [files, setFiles] = React.useState([])
  const [photos, setPhotos] = React.useState([])
  const [selected, select] = React.useState({})
  const [message, report] = React.useState('Loading…')
  const [busy, setBusy] = React.useState(false)
  const [version, reset] = React.useState(0)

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
    window.scrollTo(0, 0)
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
      select({})
      reset(version + 1)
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
  return h('main', { className: 'page' },
    h('a', { href: '/' }, '← Home'), h('a', { href: '/work' }, 'View gallery'),
    h('h1', null, 'Local photo editor'),
    h('p', null, 'Copy approved images into public/photos, then reload the list.'),
    h('button', { onClick: load, disabled: busy }, 'Reload list'),
    h(EditorForm, { key: selected._id || version, files, selected, save, cancel: () => edit({}), busy }),
    h('p', { role: 'status' }, message),
    photos.map(photo => h('div', { className: 'entry', key: photo._id },
      h(Picture, { key: photo.filename, photo }),
      h('span', null, photo.order + ' · ' + photo.title),
      h('button', { disabled: busy, onClick: () => edit(photo) }, 'Edit'),
      h('button', { disabled: busy, onClick: () => remove(photo) }, 'Delete'))))
}
root.render(h(Manager))
