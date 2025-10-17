const jwt = require("jsonwebtoken");
const { Admin } = require("../models/AdminModel");
// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
};

// Register
const adminRegister = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, message: "All fields required" });

  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin)
    return res.status(400).json({ success: false, message: "Admin already exists" });

  const newAdmin = await Admin.create({ email, password });
  res.status(201).json({
    success: true,
    message: "Admin registered successfully",
    token: generateToken(newAdmin._id),
  });
};

// Login
const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(401).json({ success: false, message: "Invalid credentials" });

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) return res.status(401).json({ success: false, message: "Invalid credentials" });

  res.status(200).json({
    success: true,
    message: "Admin logged in successfully",
    token: generateToken(admin._id),
  });
};

// Logout (frontend removes token, backend optional)
const adminLogout = (req, res) => {
  res.status(200).json({ success: true, message: "Admin logged out successfully" });
};

// Export all controllers
module.exports = {
  adminRegister,
  adminLogin,
  adminLogout,
};
