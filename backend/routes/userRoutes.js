const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getusers} = require("../controller/userController")

router.post("/customerRegister",registerUser);
router.post("/customerLogin",loginUser);
router.get("/getusers",getusers);
module.exports = router;