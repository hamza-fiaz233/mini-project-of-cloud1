const { run, get } = require("../database/db");

module.exports = {
  findByEmail: (email) => get("SELECT * FROM Users WHERE email = ?", [email]),
  create: (name, email, password, role) =>
    run(
      "INSERT INTO Users (name, email, password, role) VALUES (?,?,?,?)",
      [name, email, password, role]
    ),
};
