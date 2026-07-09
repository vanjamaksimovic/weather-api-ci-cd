const express = require("express");
const router = express.Router();

const weatherData = require("../data/weather");

router.get("/", (req, res) => {
    res.json(weatherData);
});

router.get("/:city", (req, res) => {
    const city = req.params.city;

    const weather = weatherData.find(
        item => item.city.toLowerCase() === city.toLowerCase()
    );

    if (!weather) {
        return res.status(404).json({
            message: "City not found"
        });
    }

    res.json(weather);
});

module.exports = router;
