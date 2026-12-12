// server.js
const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')

const express = require('express')
const morgan = require('morgan')
const app = express()

const methodOverride = require('method-override')

const Bird = require('./models/bird.js')



mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})


app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride('_method'))

app.use(express.static('public'))


app.get('/', (req, res) => {
  res.render('home.ejs')
})

//shows form to create a new bird
app.get('/birds/new',(req, res) => {
    res.render('birds/new.ejs')
})
//Creates a new bird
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
//Displays list of all birds
app.get('/birds',async (req, res) => {
    const allBirds = await Bird.find({})
    res.render('birds/index.ejs', { birds: allBirds })
})

//Displays a specific bird by ID
app.get('/birds/:birdId', async (req, res) => {
    const foundBird = await Bird.findById(req.params.birdId)
  res.render('birds/show.ejs', { bird: foundBird })
})

//Deletes a specific bird by ID
app.delete('/birds/:birdId', async (req, res) => {
    const deletedBird = req.params.birdId
    await Bird.findByIdAndDelete(deletedBird)
    res.redirect('/birds')
})

//Edit bird by ID
app.get('/birds/:birdId/edit', async (req, res) => {
    const foundBird = await Bird.findByIdAndUpdate(req.params.birdId)
    res.render('birds/edit.ejs', { bird: foundBird })
})

//Updates bird by ID
app.put('/birds/:birdId', async (req, res) => {
    if (req.body.isPet === 'on') {
    req.body.isPet = true;
    } else {
    req.body.isPet = false;
    }
    const foundBird = await Bird.findByIdAndUpdate(req.params.birdId,req.body)
    res.redirect('/birds')
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})
