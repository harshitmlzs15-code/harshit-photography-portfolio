// Optional starter gallery. Never replace an existing collection.
const { MongoClient } = require('mongodb')
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017')
const photos = [
  {
    title: 'The Last Crossing', filename: 'boats.webp', category: 'Landscape', order: 1,
    alt: 'Two boats cross orange reflections between the pillars of a bridge.',
    caption: 'Destined to follow the same path but confined to meet only at the start and not cross paths ever again.'
  },
  {
    title: 'The Last Time I Lived There', filename: 'kiln.webp', category: 'Landscape', order: 2,
    alt: 'Smoke drifts from a brick kiln whose chimney is reflected in still water.',
    caption: 'The chimney stays where it was. The smoke leaves and never quite finds its way back. After Class 12, I packed for college thinking I was only going away to study. Now, even before I get home for the holidays, I know the date I’ll leave again.'
  },
  {
    title: 'After Hours', filename: 'moon.webp', category: 'Street', order: 3,
    alt: 'The moon appears at the tip of a streetlight above blue rooftops.',
    caption: 'A step to either side and it’s just the moon and a streetlight. From here, the moon takes the place of the bulb.'
  }
]
async function seed() {
  const collection = client.db('portfolioDB').collection('photos')
  if (await collection.findOne({})) return console.log('Gallery already populated. Skipping.')
  for (const photo of photos) await collection.insertOne(photo)
  console.log('Added three photographs.')
}
seed().catch(function failed() {
  console.error('Check the MongoDB connection and gallery before retrying.')
  process.exitCode = 1
}).finally(() => client.close())
