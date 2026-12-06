// Creates or updates the tables to match the models.
const sequelize = require("../db");
require("../models");

sequelize.sync({ alter: true })
  .then(() => { console.log("Tables are ready"); return sequelize.close(); })
  .catch((error) => { console.error(error.message); process.exit(1); });
