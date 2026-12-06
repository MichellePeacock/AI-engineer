const { Sequelize } = require("sequelize");

// Tests use their own database, so they can wipe it freely.
const url = process.env.NODE_ENV === "test" ? process.env.DATABASE_URL_TEST : process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env.");
}

const sequelize = new Sequelize(url, {
  logging: process.env.SQL_LOG === "true" ? console.log : false,
  // Hosted databases such as Supabase need SSL
  dialectOptions: process.env.DB_SSL === "true" ? { ssl: { require: true, rejectUnauthorized: false } } : {},
});

module.exports = sequelize;
