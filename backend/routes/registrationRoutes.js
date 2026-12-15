const router = require("express").Router();
const { auth } = require("../middleware/auth");
const { register, list } = require("../controllers/registrationController");

router.post("/register", auth, register);
router.get("/registrations", auth, list);

module.exports = router;
