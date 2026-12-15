const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const { SECRET } = require("../middleware/auth");

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || name.trim().length < 3)
      return res.status(400).json({ message: "Name must be at least 3 characters" });
    if (!/^\S+@\S+\.\S+$/.test(email || ""))
      return res.status(400).json({ message: "Invalid email" });
    if (!password || password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    const mail = email.toLowerCase();
    if (await User.findByEmail(mail))
      return res.status(409).json({ message: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);
    const userRole = role === "admin" ? "admin" : "student";
    const { id } = await User.create(name.trim(), mail, hash, userRole);
    res.status(201).json({ message: "Signup successful", id });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const user = await User.findByEmail(email.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: "Wrong email or password" });

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "1d" });
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
