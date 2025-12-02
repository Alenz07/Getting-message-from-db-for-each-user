const express = require("express")
const router = express.Router()
const chatting = require("../controller/chat")
router.post("/",chatting.sendChats)
router.get('/',chatting.getChats)

module.exports  = router
