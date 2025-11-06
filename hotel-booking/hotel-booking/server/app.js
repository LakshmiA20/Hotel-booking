const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const routes = require('./routes')

const app = express()
app.use(cors())
app.use(bodyParser.json())

// Root route for testing
app.get('/', (req, res) => {
  res.send('Hotel Booking Server is running!')
})

// API routes
app.use('/api', routes)

const PORT = 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
