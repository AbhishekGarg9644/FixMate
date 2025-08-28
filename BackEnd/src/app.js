const express = require('express');
const aiRoutes = require('./routes/ai.routes')
const cors = require('cors')

const app = express()

app.use(cors())  // for sharing the  resource with frontend we have  you 


app.use(express.json()) //when we areuinsg req.body so we have you use express.json 

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.use('/ai', aiRoutes)

module.exports = app