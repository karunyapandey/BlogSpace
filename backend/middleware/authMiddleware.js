const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 🔍 DEBUG (to check if token is coming)
  console.log("HEADER:", authHeader);

  // ❌ No token
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // ✅ Extract token
  const token = authHeader.split(" ")[1];

  try {
    // ✅ Verify token
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Save user info in request
    req.user = verified;

    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid token" });
  }
};

module.exports = verifyToken;