const { ObjectId } = require('mongodb')
const fs = require('node:fs/promises')
const folder = __dirname + '/public/photos'

async function list(req, res) {
  const items = await req.app.locals.photos.find().sort({ order: 1, _id: 1 }).toArray()
  res.json(items)
}

function readId(req, res) {
  if (/^[a-f0-9]{24}$/i.test(req.params.id)) return new ObjectId(req.params.id)
  res.status(400).json({ error: 'Invalid photo ID.' })
}
function missing(res) {
  res.status(404).json({ error: 'Photo not found.' })
}
async function detail(req, res) {
  const _id = readId(req, res)
  if (!_id) return
  const item = await req.app.locals.photos.findOne({ _id })
  if (!item) return missing(res)
  res.json(item)
}

const filenamePattern = /^[A-Za-z0-9_-]+[.](jpg|jpeg|png|webp)$/
async function filenames() {
  const entries = await fs.readdir(folder, { withFileTypes: true })
  return entries.filter(entry => entry.isFile() && filenamePattern.test(entry.name))
    .map(entry => entry.name).sort()
}
async function files(req, res) {
  res.json(await filenames())
}

async function validate(body, res) {
  const limits = { title: 80, alt: 200, category: 40, caption: 500 }
  const allowed = [...Object.keys(limits), 'filename', 'order']
  function reject(error) {
    res.status(400).json({ error })
    return null
  }
  if (!body || Array.isArray(body) || Object.keys(body).some(key => !allowed.includes(key))) {
    return reject('Unexpected fields.')
  }
  const clean = {}
  for (const [key, limit] of Object.entries(limits)) {
    if (typeof body[key] !== 'string') return reject('Expected text for ' + key)
    const value = body[key].trim()
    if ((!value && key !== 'caption') || value.length > limit) {
      return reject('Check ' + key + ' (maximum ' + limit + ' characters).')
    }
    clean[key] = value
  }
  if (!Number.isSafeInteger(body.order) || body.order < 0) return reject('Invalid order.')
  if (typeof body.filename !== 'string' || !(await filenames()).includes(body.filename)) {
    return reject('Choose an existing photo file.')
  }
  clean.filename = body.filename
  clean.order = body.order
  return clean
}

async function create(req, res) {
  const photo = await validate(req.body, res)
  if (!photo) return
  const result = await req.app.locals.photos.insertOne(photo)
  res.status(201).json({ ...photo, _id: result.insertedId })
}

async function update(req, res) {
  const _id = readId(req, res)
  if (!_id) return
  const photo = await validate(req.body, res)
  if (!photo) return
  const result = await req.app.locals.photos.updateOne({ _id }, { $set: photo })
  // Saving identical values still matches a document.
  if (!result.matchedCount) return missing(res)
  res.json({ ...photo, _id })
}

async function remove(req, res) {
  const _id = readId(req, res)
  if (!_id) return
  const result = await req.app.locals.photos.deleteOne({ _id })
  if (!result.deletedCount) return missing(res)
  res.status(204).end()
}

module.exports = { list, detail, files, create, update, remove }
