require('dotenv').config()
const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./src/config/db.js")
const authRoutes = require("./src/routes/authRoutes.js")
const {protect} = require('./src/middleware/authMiddleware.js')
const candidateRoutes = require('./src/routes/candidateRoutes.js')
const companyRoutes = require('./src/routes/companyRoutes.js')
const adminRoutes = require('./src/routes/adminRoutes.js')
const browseRoutes = require('./src/routes/browseRoutes.js')
const uploadRoutes = require('./src/routes/uploadRoutes.js')

dotenv.config()

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use('/api/candidate', candidateRoutes)

app.use('/api/browse', browseRoutes)
app.use('/api/admin', adminRoutes)

app.use('/uploads', express.static('uploads'))
app.use('/api/upload', uploadRoutes)



app.get("/", (req, res) => {
    res.json({ message: "API is running..." })
})

app.get("/about", (req, res) => {
    res.send("This is about page  ")
})

app.get("/info", (req, res) => {
    res.json({ message: "This is about page " })
})

app.get('/api/auth/profile', protect, (req, res) => {
  res.json(req.user)
})

app.use("/api/auth", authRoutes)

const PORT = process.env.PORT || 5000

app.use((err, req, res, next) => {
  if (err.name === 'MulterError') {
    return res.status(400).json({ message: err.message });
  }
  next(err);
});

app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`)
})
