const express = require("express");
const verifyToken = require("../middleware/authMiddleware");
const { createContact, getAllContacts } = require("../controllers/contactController");

const router = express.Router();

// POST /contact → public
router.post("/", createContact);

// GET /contact → admin only
router.get("/", verifyToken, getAllContacts); // admin protected

module.exports = router;
