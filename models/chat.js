const db = require("../utils/db")
const{DataTypes} = require("sequelize")
const chat = db.define("chats",{
    chat_user:{
        type:DataTypes.TEXT
    }
})

module.exports = chat