const Reg = require("../models/registrationModel");
const Event = require("../models/eventModel");

exports.register = async (req, res) => {
  try {
    const { event_id, phone } = req.body;
    if (!event_id) return res.status(400).json({ message: "event_id is required" });
    if (!/^[0-9]{10,13}$/.test(phone || ""))
      return res.status(400).json({ message: "Phone must be 10 to 13 digits" });

    const event = await Event.getById(event_id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (await Reg.exists(req.user.id, event_id))
      return res.status(409).json({ message: "You are already registered for this event" });

    const { total } = await Reg.countForEvent(event_id);
    if (total >= event.capacity) return res.status(400).json({ message: "Event is full" });

    await Reg.create(req.user.id, event_id, phone);
    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.list = async (req, res) => {
  try {
    const rows =
      req.user.role === "admin" ? await Reg.listAll() : await Reg.listForUser(req.user.id);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
