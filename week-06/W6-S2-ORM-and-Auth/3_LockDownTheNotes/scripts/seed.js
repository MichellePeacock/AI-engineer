const sequelize = require("../db");
const { User, Note } = require("../models");

(async () => {
  await sequelize.sync({ force: true });   // dev only: wipes the tables
  const alice = await User.create({ email: "alice@example.com", password: "alice-test-password" });
  const bob = await User.create({ email: "bob@example.com", password: "bob-test-password" });
  await Note.bulkCreate([
    { title: "Alice's shopping", body: "Milk", userId: alice.id },
    { title: "Bob's secret plan", body: "Learn RLS", userId: bob.id },
  ]);
  console.log("Seeded alice@example.com and bob@example.com");
  await sequelize.close();
})();
