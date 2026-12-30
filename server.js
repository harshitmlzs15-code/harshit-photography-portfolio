const express = require('express')
const fs = require('node:fs')
const { MongoClient } = require('mongodb')
const photos = require('./photos')
const availability = require('./availability')

const app = express()
const port = Number(process.env.PORT || 3000)
const editing = process.env.EDIT_MODE === '1' && process.env.NODE_ENV !== 'production'
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017'
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 3000 })
app.locals.photos = client.db('portfolioDB').collection('photos')
app.locals.settings = client.db('portfolioDB').collection('settings')

function page(url, file) {
  app.get(url, function sendPage(req, res) {
    fs.readFile(__dirname + '/' + file, 'utf8', function sendHtml(error, html) {
      if (error) return res.status(500).type('html').send('<p>Page unavailable.</p>')
      res.type('html').send(html)
    })
  })
}

page('/', 'pages/home.html')
page('/work', 'pages/work.html')
page('/about', 'pages/about.html')
page('/contact', 'pages/contact.html')
app.use('/assets', express.static(__dirname + '/public', { index: false }))
// Older gallery records may point to JPEG originals missing from a fresh checkout.
app.get("/assets/photos/river_ganga.jpeg", (req, res) => res.redirect("/assets/photos/boats.webp"))
app.get("/assets/photos/bricks.jpeg", (req, res) => res.redirect("/assets/photos/kiln.webp"))
app.get("/assets/photos/somewhere.jpeg", (req, res) => res.redirect("/assets/photos/moon.webp"))
for (const name of ['react', 'react-dom']) {
  app.get('/vendor/' + name + '.js', function sendLibrary(req, res) {
    res.sendFile(__dirname + '/node_modules/' + name + '/umd/' + name + '.production.min.js')
  })
}

app.get('/api/availability', availability.read)
app.get('/api/photos', photos.list)
app.get('/api/photos/:id', photos.detail)

// Editor routes
if (editing) {
  const origin = 'http://127.0.0.1:' + port
  function localWrite(req, res, next) {
    if (req.get('Origin') !== origin || req.get('Host') !== '127.0.0.1:' + port) {
      return res.status(403).json({ error: 'Open the editor at ' + origin + '/manage' })
    }
    if (req.method !== 'DELETE' && !req.is('application/json')) {
      return res.status(400).json({ error: 'Expected JSON.' })
    }
    next()
  }
  const json = express.json({ limit: '12kb' })
  page('/manage', 'private/manage.html')
  app.get('/manage.js', function sendEditor(req, res) {
    res.sendFile(__dirname + '/private/manage.js')
  })
  app.get('/api/files', photos.files)
  app.put('/api/availability', localWrite, json, availability.save)
  app.post('/api/photos', localWrite, json, photos.create)
  app.put('/api/photos/:id', localWrite, json, photos.update)
  app.delete('/api/photos/:id', localWrite, photos.remove)
}

app.use(function missing(req, res) {
  res.status(404).json({ error: 'Page or resource not found.' })
})
app.use(function handleError(error, req, res, next) {
  if (res.headersSent) return next(error)
  if (error.status === 404) return res.status(404).send('File not found.')
  if (error.status >= 400 && error.status < 500) {
    return res.status(400).json({ error: 'Check JSON format and size.' })
  }
  res.status(500).json({ error: 'Collection unavailable. Please try again.' })
})

// Leave navigation usable even when the database starts late.
client.connect().catch(function offline() {
  console.warn('Check MongoDB. Restart the app after starting the database.')
})
app.listen(port, editing ? '127.0.0.1' : undefined, function ready() {
  console.log('http://127.0.0.1:' + port + (editing ? '/manage' : '/'))
})
