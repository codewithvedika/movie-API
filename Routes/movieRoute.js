const { getMovie, postMovie, putMovie, deleteMovie } = require("../Controller/movieController")
const admin = require("../Middleware/admin")
const auth = require("../Middleware/auth")
const route = require("express").Router()

route.get("/", getMovie)
route.post("/", [auth,admin], postMovie)
route.put("/:id", auth, putMovie)
route.delete("/:id", auth, deleteMovie)

module.exports = route