const express = require("express");
const store = require("./store");
const { validateBooking } = require("./validate");

// Stand-in for the JWT middleware from week 6: the user id arrives in a header.
function requireUser(req, res, next) {
  const id = req.get("x-user-id");
  if (!id) return res.status(401).json({ error: "Log in first" });
  req.userId = id;
  next();
}

function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/api/bookings", requireUser, (req, res) => {
    res.json(store.all().filter((b) => b.userId === req.userId));
  });

  app.post("/api/bookings", requireUser, (req, res) => {
    const error = validateBooking(req.body);
    if (error) return res.status(400).json({ error });
    const { room, date, slot } = req.body;
    const clash = store.all().find((b) => b.room === room && b.date === date && b.slot === slot && b.status === "confirmed");
    if (clash) return res.status(409).json({ error: "That room is already booked for that slot" });
    res.status(201).json(store.add({ room, date, slot, userId: req.userId }));
  });

  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  return app;
}

module.exports = { createApp };
