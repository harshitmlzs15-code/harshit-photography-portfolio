// Run manually against an empty local collection only.
const { MongoClient } = require('mongodb')
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017')
const samples = [
  ['Rain line', 'rain.webp', 'Red car passing India Gate on a wet night', 'Street'],
  ['Last light', 'ridge.webp', 'Peach evening light on a snowy ridge', 'Landscape'],
  ['Two vessels', 'clay.webp', 'Clay pitcher and blue vase in angled sunlight', 'Still life']
]
async function seed() {
  const photos = client.db('portfolioDB').collection('photos')
  if (await photos.findOne({})) return console.log('Collection already contains photos. Skipping.')
  let order = 1
  for (const [title, filename, alt, category] of samples) {
    await photos.insertOne({ title, filename, alt, category, order, caption: 'AI-generated demo. Replace before publication.' })
    order++
  }
  console.log('Added three demo records.')
}
seed().catch(function failed() {
  console.error('Check the local MongoDB service.')
  process.exitCode = 1
}).finally(() => client.close())
