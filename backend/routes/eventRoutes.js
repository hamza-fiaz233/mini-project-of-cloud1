const router = require("express").Router();
const c = require("../controllers/eventController");
const { auth, isAdmin } = require("../middleware/auth");

router.get("/", c.getEvents);
router.get("/:id", c.getEvent);
router.post("/", auth, isAdmin, c.createEvent);
router.put("/:id", auth, isAdmin, c.updateEvent);
router.delete("/:id", auth, isAdmin, c.deleteEvent);

module.exports = router;
