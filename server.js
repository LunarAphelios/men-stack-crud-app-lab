// server.js
const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')

const express = require('express')
const morgan = require('morgan')
const app = express()

const Bird = require('./models/bird.js')


mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})


app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))


app.get('/', (req, res) => {
  res.render('home.ejs')
})

app.get('/birds/new',(req, res) => {
    res.render('birds/new.ejs')
})

app.post('/birds',async (req, res) => {
    if (req.body.isPet === 'on') {
    req.body.isPet = true;
    } else {
    req.body.isPet = false;
    }
    
    const createdBird = await Bird.create(req.body)
    console.log(createdBird)
    res.redirect('/birds')

})

app.get('/birds',async (req, res) => {
    const allBirds = await Bird.find({})
    res.render('birds/index.ejs', { birds: allBirds })
})

app.get('/birds/:birdId', async (req, res) => {
    const foundBird = await Bird.findById(req.params.birdId)
  res.render('birds/show.ejs', { bird: foundBird })
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})
