# Feature: cancel a booking

Issue #14. As a user, I want to cancel a booking I no longer need, so the room is free for someone else.

## Specification

`POST /api/bookings/:id/cancel`

| Situation | Response |
| --- | --- |
| Not logged in | 401 |
| No booking with that id | 404 `{ "error": "Booking not found" }` |
| The booking belongs to someone else | 403 `{ "error": "That isn't your booking" }` |
| Already cancelled | 409 `{ "error": "Booking is already cancelled" }` |
| Success | 200, the booking with `"status": "cancelled"` |

After a cancellation, the same room, date and slot can be booked again.

## Rules for this exercise

1. Write the tests in `tests/cancel.test.js` yourself first, and watch them fail.
2. Commit the failing tests.
3. Then ask Claude Code to make them pass, without changing your tests.
4. Review the diff line by line before you accept it, then commit.
