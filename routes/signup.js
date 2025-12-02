const express = require("express")
const router = express.Router()
const signUP = require("../controller/signUP")
router.post("/",signUP.signup)

module.exports = router
