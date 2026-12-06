const express = require("express");
const pool = require("./db");

const app = express();

// GET /api/customers?name=Alice%20Johnson&sort=country
app.get("/api/customers", async (req, res) => {
  const name = req.query.name ?? "";
  const sort = req.query.sort ?? "customer_name";

  // VULNERABLE: user input is glued straight into the SQL.
  // TODO 1: use a $1 parameter for name
  // TODO 2: sort can't be a parameter: map it through an allow-list of real column names
  const sql = `SELECT id, customer_name, country FROM customers WHERE customer_name = '${name}' ORDER BY ${sort}`;

  try {
    const result = await pool.query(sql);
    // node-postgres returns an array of results when one string holds several statements
    const rows = Array.isArray(result) ? result.flatMap((r) => r.rows ?? []) : result.rows;
    res.json(rows);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Search failed" });
  }
});

// Why do parameters prevent injection? Explain in your own words:
//

module.exports = app;
