const chat = require("./chat")
const user = require("./user")
user.hasMany(chat)
chat.belongsTo(user)
module.exports = {chat,user}
