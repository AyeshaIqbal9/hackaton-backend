const express = require("express");
const router = express.Router();
const { getMyProfile, createProfile, updateProfile } = require("../controllers/profileController");

router.get("/me", getMyProfile);
router.post("/", createProfile);
router.put("/:id", updateProfile);

module.exports = router;
