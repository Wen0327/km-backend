import express = require("express");
import dotenv = require("dotenv");
import healthRouter = require("./routes/health.route");

dotenv.config();

const app = express();
app.use(express.json());

// routes
app.use(healthRouter);

app.get("/", (_req, res) => {
  res.send("Hello from backend!");
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;
app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});
