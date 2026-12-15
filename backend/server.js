const express = require("express");
const cors = require("cors");
require("./database/db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Campus Event API is running" }));
app.use("/api/events", require("./routes/eventRoutes"));
app.use("/api", require("./routes/authRoutes"));
app.use("/api", require("./routes/registrationRoutes"));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

const PORT = 5000;
app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
