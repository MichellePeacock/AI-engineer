const User = require("./user");
const Note = require("./note");

// A user has many notes; each note belongs to one user
User.hasMany(Note, { foreignKey: { name: "userId", allowNull: false }, onDelete: "CASCADE" });
Note.belongsTo(User, { foreignKey: { name: "userId", allowNull: false } });

module.exports = { User, Note };
