// Your validateNote from W5-S2. Replace this with your own version if you prefer.
function validateNote(note) {
  if (note === null || typeof note !== "object" || Array.isArray(note)) {
    return { valid: false, errors: ["Note must be an object"] };
  }
  const errors = [];
  const title = typeof note.title === "string" ? note.title.trim() : "";
  if (title === "") errors.push("Title is required");
  else if (title.length > 100) errors.push("Title must be 100 characters or fewer");

  if (note.body !== undefined) {
    if (typeof note.body !== "string") errors.push("Body must be text");
    else if (note.body.length > 5000) errors.push("Body must be 5000 characters or fewer");
  }
  return { valid: errors.length === 0, errors };
}

module.exports = { validateNote };
