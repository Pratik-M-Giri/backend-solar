const express = require("express");
const adminController = require("../controllers/adminController");
const verifyToken = require("../middleware/authMiddleware");
const { getAllContacts } = require("../controllers/contactController");
const router = express.Router();

router.post("/register", adminController.adminRegister);
router.post("/login", adminController.adminLogin);
router.post("/logout", verifyToken, adminController.adminLogout);
router.get("/contacts", verifyToken, getAllContacts); // ✅ admin only

module.exports = router;
