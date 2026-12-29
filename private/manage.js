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

