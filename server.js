const express = require('express')
const { MongoClient } = require('mongodb')

const app = express()
const port = Number(process.env.PORT || 3000)
const editing = process.env.EDIT_MODE === '1' && process.env.NODE_ENV !== 'production'
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017'
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 3000 })
app.locals.photos = client.db('portfolioDB').collection('photos')

// Leave navigation usable even when the database starts late.
client.connect().catch(function offline() {
  console.warn('Check MongoDB. Restart the app after starting the database.')
})
app.listen(port, editing ? '127.0.0.1' : undefined, function ready() {
  console.log('http://127.0.0.1:' + port + (editing ? '/manage' : '/'))
})
