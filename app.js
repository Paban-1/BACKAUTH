const express = require("express")
const app = express()
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const cookieParser = require("cookie-parser")

app.use(express.json())
app.set("view engine", "ejs")
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))



app.get("/", (req, res) => {
    let token = jwt.sign({ email: "paban@gmail.com" }, "secretkey")
    res.cookie("token", token)
    res.send("Token is Set in Cookie")
})

app.get("/read", (req, res) => {
    let data = jwt.verify(req.cookies.token, "secretkey")
    console.log(data);
})

app.listen(3000, () => {
    console.log("The Server is Runing eon PORT 3000");

})