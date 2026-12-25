const fs = require("fs");
const path = require("path");

module.exports = (req, res) => {
  const filePath = path.join(process.cwd(), "backend", "data", "festivals.json");
  try {
    const data = fs.readFileSync(filePath, "utf8");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(200).send(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to load festivals data" });
  }
};
