const express = require('express')
const { MongoClient } = require('mongodb')

const app = express()
const port = Number(process.env.PORT || 3000)
const editing = process.env.EDIT_MODE === '1' && process.env.NODE_ENV !== 'production'
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017'
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 3000 })
app.locals.photos = client.db('portfolioDB').collection('photos')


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
