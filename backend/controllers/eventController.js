const Event = require("../models/eventModel");

function validate(b) {
  if (!b.title || b.title.trim().length < 3) return "Title must be at least 3 characters";
  if (!b.date || !/^\d{4}-\d{2}-\d{2}$/.test(b.date)) return "Date must be in YYYY-MM-DD format";
  if (!b.venue) return "Venue is required";
  if (!b.category) return "Category is required";
  if (b.capacity !== undefined && (!Number.isInteger(b.capacity) || b.capacity < 1))
    return "Capacity must be a positive whole number";
  return null;
}

exports.getEvents = async (req, res) => {
  try {
    res.json(await Event.getAll());
  } catch (err) {
    res.status(500).json({ message: "Could not load events" });
  }
};

exports.getEvent = async (req, res) => {
  try {
    const event = await Event.getById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: "Could not load event" });
  }
};

exports.createEvent = async (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ message: error });
  try {
    const { id } = await Event.create(req.body);
    res.status(201).json(await Event.getById(id));
  } catch (err) {
    res.status(500).json({ message: "Could not create event" });
  }
};

exports.updateEvent = async (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ message: error });
  try {
    const { changes } = await Event.update(req.params.id, req.body);
    if (!changes) return res.status(404).json({ message: "Event not found" });
    res.json(await Event.getById(req.params.id));
  } catch (err) {
    res.status(500).json({ message: "Could not update event" });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const { changes } = await Event.remove(req.params.id);
    if (!changes) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ message: "Could not delete event" });
  }
};
