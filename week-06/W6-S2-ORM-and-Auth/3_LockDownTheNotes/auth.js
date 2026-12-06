const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET;
// Refuse to run with a missing or weak secret: never fall back to a default
if (!SECRET || SECRET.length < 32) {
  throw new Error("JWT_SECRET must be set to at least 32 random characters. See .env.example.");
}

function signToken(user) {
  return jwt.sign({ sub: user.id }, SECRET, { expiresIn: "1h" });
}

// TODO 1: requireAuth(req, res, next)
//  - read "Authorization: Bearer <token>" from req.get("authorization")
//  - jwt.verify(token, SECRET); on success set req.user = { id: payload.sub } and call next()
//  - missing or invalid token: 401 { error: "Please log in" }
function requireAuth(req, res, next) {
  next();
}

module.exports = { signToken, requireAuth };
