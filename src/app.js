const express = require("express");
const electionsRoutes = require("./routes/elections.routes");

const app = express();

app.use(express.json());
app.use("/", electionsRoutes);

module.exports = app;
