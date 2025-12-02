const express = require("express")
const mysql = require("mysql2")
const app = express()
const db  = require("./utils/db");
const models = require("./models/index")
const path  = require("path")
const signup  = require("./routes/signup")
const login  = require("./routes/login")
const chat  = require("./routes/chat")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("./public"))
app.use("/log",login)
app.use("/sign",signup)
app.use("/chat",chat)

app.get("/signup",(req,res)=>{
    res.sendFile(path.join(__dirname, "views", "signup.html"))
    })
app.get("/login",(req,res)=>{
        res.sendFile(path.join(__dirname, "views", "login.html"))
    })
app.get("/chatView",(req,res)=>{
        res.sendFile(path.join(__dirname, "views", "chatView.html"))
    })

async function checkking()
{
    try {
        const connection = await db.sync({force:false})
        console.log("synced successfully")
        app.listen(2000,()=>{
        console.log("database is linked")
})
    } catch (error) {
        console.log(`some error happend ${error}`)
    }
}checkking()
