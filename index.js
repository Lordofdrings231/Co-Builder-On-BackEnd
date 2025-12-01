require ("dotenv").config()
const express = require('express')
const cors = require("cors")
const connectDB = require("./config/db")
const app = express()
const authRoutes = require('./route/auth')
const {protect} = require('./middleware/authmiddleware')
const bookingRoutes = require ("./route/booking")

const PORT = process.env.PORT || 5000
connectDB(process.env.MONGO_URI)


app.use(cors())
app.use(express.json())
app.use("/api/bookings", bookingRoutes)
app.get("/api/auth/me", protect, (req, res)=>{
    req.json({user: req.user})
})
app.use("/api/auth", authRoutes)
app.get('/', (req,res)=>{
    re.send('SERVER RUNNING')
})

app.listen(PORT, () => {
    console.log(`Server listening at http://localhost:${PORT}`)
    }
)