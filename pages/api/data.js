const config = require("../../config.json");

export default async function handler(req, res) {
  const {lat, lon} = config;
  const API_URL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weather_code,precipitation,precipitation_probability,apparent_temperature,rain,snowfall&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,rain,snowfall,precipitation,weather_code&timezone=auto`;

try {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  res.status(200).json(data);
} catch (error) {
  res.status(500).json({ message: "Error fetching weather data" });
}
}
