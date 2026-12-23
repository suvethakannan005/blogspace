const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  updateProfile
} = require("../controllers/authcontrollers");

const { protect } = require("../middleware/authmiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/profile", protect, updateProfile);

module.exports = router;