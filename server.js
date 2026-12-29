const express = require('express')

const app = express()
const port = Number(process.env.PORT || 3000)
const editing = process.env.EDIT_MODE === '1' && process.env.NODE_ENV !== 'production'
app.listen(port, editing ? '127.0.0.1' : undefined, function ready() {
  console.log('http://127.0.0.1:' + port + (editing ? '/manage' : '/'))
})
