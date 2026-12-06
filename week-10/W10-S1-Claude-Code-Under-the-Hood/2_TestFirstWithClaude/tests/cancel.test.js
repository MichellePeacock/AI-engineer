const request = require("supertest");
const { createApp } = require("../src/app");
const store = require("../src/store");

const app = createApp();
const as = (user) => ({ "x-user-id": user });
const BOOKING = { room: "Ada", date: "2026-12-01", slot: "09:00" };

beforeEach(() => store.reset());

// Turn each of these into a real test, run them, and watch them fail BEFORE asking Claude Code for code.
test.todo("returns 401 when not logged in");
test.todo("returns 404 for a booking that doesn't exist");
test.todo("returns 403 when cancelling someone else's booking");
test.todo("cancels your own booking and returns it with status cancelled");
test.todo("returns 409 when the booking is already cancelled");
test.todo("frees the slot so it can be booked again");
