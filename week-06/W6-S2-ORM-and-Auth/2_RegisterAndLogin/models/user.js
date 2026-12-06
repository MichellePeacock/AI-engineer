const { DataTypes } = require("sequelize");
const bcrypt = require("bcryptjs");
const sequelize = require("../db");

const User = sequelize.define(
  "User",
  {
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
    password: { type: DataTypes.STRING, allowNull: false },
  },
  {
    // TODO 1: a defaultScope that excludes the password attribute,
    //         and a "withPassword" scope that includes it (for login only)
    hooks: {
      // TODO 2: beforeSave: if user.changed("password"), replace it with await bcrypt.hash(password, 12)
    },
  }
);

// Never send the hash, even if a query asked for it
User.prototype.toJSON = function () {
  const { password, ...safe } = this.get();
  return safe;
};

module.exports = User;
