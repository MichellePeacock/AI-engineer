const bcrypt = require("bcryptjs");
const db = require("./db");
const User = require("./models/user");

// TODO 3: once login uses bcrypt, store hashes: await bcrypt.hash("...", 12)
const USE_HASHES = false;

(async () => {
  await db.connect();
  await User.deleteMany({});
  const hash = async (p) => (USE_HASHES ? bcrypt.hash(p, 12) : p);
  await User.create([
    { email: "admin@example.com", password: await hash("admin-very-secret-password"), role: "admin" },
    { email: "sam@example.com", password: await hash("sam-very-secret-password") },
  ]);
  console.log("Seeded admin@example.com and sam@example.com");
  await db.disconnect();
})();
