const express = require('express')
const router = require('./routes')
const app = express()
const port = 3000
const session = require("express-session");

app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: false }))
app.use(express.static("public"));
app.use(
    session({
        secret: "tea-secret",
        resave: false,
        saveUninitialized: false
    })
);
app.use('/', router)


app.listen(port, () => {
    console.log(`Risol mayo harga Rp.${port}`)
})