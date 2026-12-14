const { run, get, all } = require("../database/db");

module.exports = {
  getAll: () => all("SELECT * FROM Events ORDER BY date"),
  getById: (id) => get("SELECT * FROM Events WHERE id = ?", [id]),
  create: (e) =>
    run(
      "INSERT INTO Events (title, description, date, venue, category, capacity) VALUES (?,?,?,?,?,?)",
      [e.title, e.description || "", e.date, e.venue, e.category, e.capacity || 100]
    ),
  update: (id, e) =>
    run(
      "UPDATE Events SET title=?, description=?, date=?, venue=?, category=?, capacity=? WHERE id=?",
      [e.title, e.description || "", e.date, e.venue, e.category, e.capacity || 100, id]
    ),
  remove: (id) => run("DELETE FROM Events WHERE id = ?", [id]),
};
