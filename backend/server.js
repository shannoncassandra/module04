const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/users", require("./routes/user.routes"));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(5000, () => console.log("running"));

require("dotenv").config();
const connectDB = require("./config/db");
connectDB();