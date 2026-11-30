const express = require("express")
const router = express.Router();

const {registerUser, loginUser} = require("../controller/userController")

router.post("/customerRegister",registerUser);
router.post("/customerLogin",loginUser);

module.exports = router;