const ROOMS = ["Ada", "Turing", "Hopper"];
const SLOTS = ["09:00", "11:00", "14:00", "16:00"];

// Returns an error message, or null if the booking request is valid
function validateBooking({ room, date, slot } = {}) {
  if (!ROOMS.includes(room)) return `room must be one of ${ROOMS.join(", ")}`;
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return "date must be YYYY-MM-DD";
  if (!SLOTS.includes(slot)) return `slot must be one of ${SLOTS.join(", ")}`;
  return null;
}

module.exports = { validateBooking, ROOMS, SLOTS };
