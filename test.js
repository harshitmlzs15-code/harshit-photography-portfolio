// Exercise the real handlers with one in-memory record. No database writes.
const api = require('./photos')
const fs = require('node:fs')
const { ObjectId } = require('mongodb')
const id = new ObjectId()
let record
const collection = {
  insertOne(photo) {
    record = { ...photo, _id: id }
    return { insertedId: id }
  },
  findOne(query) {
    if (query._id.equals(id)) return record
  },
  updateOne(query, changes) {
    if (!this.findOne(query)) return { matchedCount: 0 }
    Object.assign(record, changes.$set)
    return { matchedCount: 1 }
  },
  deleteOne(query) {
    if (!this.findOne(query)) return { deletedCount: 0 }
    record = null
    return { deletedCount: 1 }
  }
}
function check(condition, message) {
  if (!condition) throw Error(message)
}
async function call(handler, expected, body, key = id.toString()) {
  const req = { app: { locals: { photos: collection } }, params: { id: key }, body }
  const res = {
    code: 200,
    status(code) { this.code = code; return this },
    json(value) { this.value = value },
    end() {}
  }
  await handler(req, res)
  check(res.code === expected, handler.name + ' returned ' + res.code)
  return res.value
}
async function checkAvailability() {
  const availability = require('./availability')
  let saved = null
  const settings = {
    findOne() { return saved },
    updateOne(key, changes, options) {
      check(key._id === 'availability' && options.upsert, 'Missing settings key or upsert')
      saved = changes.$set
    }
  }
  const req = { app: { locals: { settings } } }
  const res = {
    set() {},
    status(code) { this.code = code; return this },
    json(value) { this.value = value }
  }
  await availability.read(req, res)
  check(res.value.status === 'available', 'Wrong initial status')
  for (const status of ['available', 'enquiries', 'unavailable']) {
    await availability.save({ ...req, body: { status } }, res)
    await availability.read(req, res)
    check(res.value.status === status, 'Could not save ' + status)
  }
  for (const body of [null, {}, { status: 'bad' }, { status: 'available', extra: true }]) {
    res.code = 200
    await availability.save({ ...req, body }, res)
    check(res.code === 400 && saved.status === 'unavailable', 'Invalid status saved')
  }
}

async function run() {
  await checkAvailability()
  const files = await call(api.files, 200)
  for (const name of ['boats.webp', 'moon.webp', 'kiln.webp', 'portrait.webp', 'rain.webp']) {
    check(files.includes(name), 'Missing ' + name)
  }
  for (const color of ['Black', 'White']) {
    const icon = fs.readFileSync("public/H-" + color + ".svg", "utf8")
    check(!icon.includes("stroke"), "Favicon should have no outline")
  }
  const photo = { title: '  Moon  ', filename: 'moon.webp', category: 'Street',
    alt: 'Moon beside a lamp', caption: '', order: 0 }
  for (const invalid of [{ order: -1 }, { _id: id }, { filename: '../moon.webp' },
    { title: ' ' }, { caption: 'x'.repeat(501) }]) {
    await call(api.create, 400, { ...photo, ...invalid })
  }
  check(!record, 'Invalid data was saved')
  await call(api.create, 201, photo)
  check((await call(api.detail, 200)).title === 'Moon', 'Expected trimmed title')
  await call(api.detail, 400, null, 'bad-id')
  await call(api.update, 200, photo)
  await call(api.update, 200, { ...photo, order: 2 })
  check(record.order === 2, 'Order did not change')
  await call(api.remove, 204)
  await call(api.detail, 404)
  await call(api.remove, 404)
  check(fs.existsSync('public/photos/moon.webp'), 'Photo file missing after deletion')
  console.log('Passed asset, validation, create, read, update and delete checks.')
}
run().catch(error => {
  console.error(error)
  process.exitCode = 1
})
