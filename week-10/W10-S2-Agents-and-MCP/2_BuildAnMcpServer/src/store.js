const ROOMS = [
  { name: "Ada", seats: 4, screen: true },
  { name: "Turing", seats: 8, screen: true },
  { name: "Hopper", seats: 12, screen: false },
];

function createStore() {
  const bookings = [];
  return {
    rooms: () => ROOMS,
    list: (date) => bookings.filter((b) => !date || b.date === date),
    add(booking) {
      if (bookings.some((b) => b.room === booking.room && b.date === booking.date && b.slot === booking.slot)) {
        throw new Error(`${booking.room} is already booked at ${booking.slot} on ${booking.date}`);
      }
      const saved = { id: bookings.length + 1, ...booking };
      bookings.push(saved);
      return saved;
    },
  };
}

module.exports = { createStore, ROOMS };
