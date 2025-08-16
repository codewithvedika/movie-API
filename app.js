const userRoute = require("./Routes/userRoute")
const movieRoute = require("./Routes/movieRoute")
const categoryRoute = require("./Routes/categoryRoute")
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv/config")

const app = express()

app.use(express.json())
app.use(cors())

app.get("/", (req, res) => {
    res.send("home")
})

app.use("/api/user", userRoute)
app.use("/api/movie", movieRoute)
app.use("/api/category", categoryRoute)

app.listen(process.env.PORT || 3000)

async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}
db()