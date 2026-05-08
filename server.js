const express = require("express");
const routes = require("./routes")
const app = express()
const cors = require("cors")

app.use(cors())
app.use(routes)

app.listen(3000, () => {
    console.log("Rodando em: localhost:3000")
})