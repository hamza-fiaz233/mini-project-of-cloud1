const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "campus_secret_key";

function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Login required" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

function isAdmin(req, res, next) {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admin access only" });
  next();
}

module.exports = { auth, isAdmin, SECRET };
