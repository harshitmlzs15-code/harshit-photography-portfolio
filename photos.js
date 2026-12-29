const { ObjectId } = require('mongodb')
const fs = require('node:fs/promises')
const folder = __dirname + '/public/photos'

async function list(req, res) {
  const items = await req.app.locals.photos.find().sort({ order: 1, _id: 1 }).toArray()
  res.json(items)
}

module.exports = { list }
