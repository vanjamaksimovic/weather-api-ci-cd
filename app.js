const express = require("express");

const app = express();

const weatherRoutes = require("./routes/weather");

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Weather API is running"
    });
});

app.use("/weather", weatherRoutes);

module.exports = app;
