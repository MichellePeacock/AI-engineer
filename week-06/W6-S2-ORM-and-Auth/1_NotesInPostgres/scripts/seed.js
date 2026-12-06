const sequelize = require("../db");
const { Note } = require("../models");

const notes = [
  { title: "Shopping", body: "Milk, eggs, coffee" },
  { title: "Week 6", body: "Finish the RLS audit" },
  { title: "Ideas", body: "A tool that tidies my Downloads folder" },
];

(async () => {
  await sequelize.sync({ force: true });   // dev only: wipes the tables
  await Note.bulkCreate(notes);
  console.log(`Seeded ${notes.length} notes`);
  await sequelize.close();
})();
