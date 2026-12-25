const festivals = require("../backend/data/festivals.json");

module.exports = (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).json(festivals);
};
