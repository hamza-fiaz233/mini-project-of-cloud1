const { run, get, all } = require("../database/db");

const BASE = `SELECT r.id, r.event_id, r.phone, r.created_at,
  e.title, e.date, e.venue, u.name AS user_name
  FROM Registrations r
  JOIN Events e ON e.id = r.event_id
  JOIN Users u ON u.id = r.user_id`;

module.exports = {
  create: (userId, eventId, phone) =>
    run(
      "INSERT INTO Registrations (user_id, event_id, phone) VALUES (?,?,?)",
      [userId, eventId, phone]
    ),
  exists: (userId, eventId) =>
    get("SELECT id FROM Registrations WHERE user_id = ? AND event_id = ?", [userId, eventId]),
  countForEvent: (eventId) =>
    get("SELECT COUNT(*) AS total FROM Registrations WHERE event_id = ?", [eventId]),
  listForUser: (userId) => all(BASE + " WHERE r.user_id = ? ORDER BY r.created_at DESC", [userId]),
  listAll: () => all(BASE + " ORDER BY r.created_at DESC"),
};
