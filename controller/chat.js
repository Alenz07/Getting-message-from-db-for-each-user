const json = require("jsonwebtoken")
const chat = require("../models/chat")
async function sendChats(req,res){
    const{msg} = req.body
    const token  = req.headers["authorization"]
    console.log(token)
const key = json.verify(token,"MYSECRETKEY")
const id = key.id
console.log(key)
try {
    const addChat = await chat.create({
        chat_user:msg, UserId: id
    })
    console.log("working")
    res.status(200).send("Yess")
}
 catch (error) {
    console.log(error)
}
}

async function getChats(req,res){
    const token  = req.headers["authorization"]
    console.log(token)
const key = json.verify(token,"MYSECRETKEY")
const id = key.id
try {
    const data = await chat.findAll({where:{UserId:id}})
    res.send(data)
    
} catch (error) {
    console.log(error)
}
    

}

module.exports = {sendChats,getChats}