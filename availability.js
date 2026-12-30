// One setting for the entire portfolio, separate from the photo collection.
const key = { _id: 'availability' }
const choices = ['available', 'enquiries', 'unavailable']

async function read(req, res) {
  const record = await req.app.locals.settings.findOne(key)
  const status = record ? record.status : 'available'
  if (!choices.includes(status)) return res.status(500).json({ error: 'Invalid saved status.' })
  res.set('Cache-Control', 'no-store')
  res.json({ status })
}

async function save(req, res) {
  const status = req.body?.status
  if (!choices.includes(status) || Object.keys(req.body).length !== 1) {
    return res.status(400).json({ error: 'Choose a valid availability.' })
  }
  await req.app.locals.settings.updateOne(key, { $set: { status } }, { upsert: true })
  res.json({ status })
}

module.exports = { read, save }
