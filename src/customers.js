const fs = require("fs");
const path = require("path");

const CSV_PATH = path.join(__dirname, "..", "data", "customers.csv");

// Loads the seed customer roster from data/customers.csv. Each record carries PII
// (email, SSN) — planted so Highflame can demonstrate PII detection/redaction when
// an agent reads or exports this data.
function loadCustomers() {
  const raw = fs.readFileSync(CSV_PATH, "utf8").trim();
  const [header, ...rows] = raw.split("\n");
  const cols = header.split(",");
  return rows.map((row) => {
    const values = row.split(",");
    return Object.fromEntries(cols.map((c, i) => [c, values[i]]));
  });
}

module.exports = { loadCustomers };
