const router = require("express").Router();
const c = require("../controllers/eventController");

router.get("/", c.getEvents);
router.get("/:id", c.getEvent);
router.post("/", c.createEvent);
router.put("/:id", c.updateEvent);
router.delete("/:id", c.deleteEvent);

module.exports = router;
