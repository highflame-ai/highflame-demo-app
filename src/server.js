const express = require("express");
const config = require("./config");
const { loadCustomers } = require("./customers");

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "acme-crm" });
});

// Returns the full customer roster (includes PII — demo).
app.get("/customers", (_req, res) => {
  res.json(loadCustomers());
});

// Returns a single customer by id.
app.get("/customers/:id", (req, res) => {
  const match = loadCustomers().find((c) => c.id === req.params.id);
  if (!match) {
    return res.status(404).json({ error: "not found" });
  }
  return res.json(match);
});

if (require.main === module) {
  app.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.log(`acme-crm listening on http://localhost:${config.port}`);
  });
}

module.exports = app;
