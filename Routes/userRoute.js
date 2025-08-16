const { getUser, postUser, loginUser, putUser } = require("../Controller/userController")
const route = require("express").Router()

route.get("/", getUser)
route.post("/", postUser)
route.post("/login", loginUser)
route.put("/:id", putUser)

module.exports = route