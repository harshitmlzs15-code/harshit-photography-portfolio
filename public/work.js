function Card({ photo }) {
  return h('a', { href: photoLink(photo) },
    h(Picture, { photo }), h('span', null, photo.title))
}

function Gallery({ data }) {
  return h('div', { className: 'gallery' },
    data.map(photo => h(Card, { key: photo._id, photo })))
}

