const express = require("express");
const routes = express.Router()
const { personagens } = require("./controllers/PagesControllers")

routes.get("/personagens", personagens)

module.exports = routes;