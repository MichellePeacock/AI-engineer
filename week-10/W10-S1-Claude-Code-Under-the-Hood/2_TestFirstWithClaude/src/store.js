// In-memory storage, so the exercise needs no database. Swap for Postgres in a real app.
let bookings = [];
let nextId = 1;

module.exports = {
  all: () => bookings,
  find: (id) => bookings.find((b) => b.id === id),
  add(booking) {
    const saved = { id: nextId++, status: "confirmed", ...booking };
    bookings.push(saved);
    return saved;
  },
  reset() {
    bookings = [];
    nextId = 1;
  },
};
