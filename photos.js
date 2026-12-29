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

module.exports = { list, detail, files }
