const express = require('express')
let app = express()
let cors = require('cors')

const dotenv = require('dotenv').config()
let port = process.env.PORT || 3000
let connectDB = require('./config/connectionDB')
connectDB()
app.use(express.json())
app.use(cors())
let recipe = require('./routes/recipie')
let user = require('./routes/user')
let favorite = require('./routes/favorite')
app.use('/recipe',recipe)
app.use('/user',user)
app.use('/favorite', favorite)
app.use('/public', express.static('public'))// allow browser to show all data in public folder

app.listen(port, ()=>{
    console.log(`server is working on port ${port}`)
})