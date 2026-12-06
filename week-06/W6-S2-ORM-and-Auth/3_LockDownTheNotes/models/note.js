const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Note = sequelize.define("Note", {
  title: { type: DataTypes.STRING(100), allowNull: false, validate: { notEmpty: true } },
  body: { type: DataTypes.TEXT, allowNull: false, defaultValue: "" },
});

module.exports = Note;
