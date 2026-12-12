// models/bird.js
const mongoose = require('mongoose')

const birdSchema = new mongoose.Schema({
  name: String,
  image: String,
  isPet: Boolean
})

const Bird = mongoose.model('Bird', birdSchema)

module.exports = Bird
