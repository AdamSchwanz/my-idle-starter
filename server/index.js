// server/index.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/gold", (req, res) => {
  res.json({ gold: 1000 }); // Example response
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
