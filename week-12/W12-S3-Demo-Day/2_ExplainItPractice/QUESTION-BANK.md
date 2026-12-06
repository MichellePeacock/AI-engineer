# Explain-it check: question bank

Assessors pick parts of your project and ask questions like these. Practise in pairs: one asks, one answers
without looking at the code first, then check the answer against the code together.

## The whole system

1. Walk me through what happens, from click to screen, when a user uses the AI feature.
2. Where is the API key stored, and how do you know it never reaches the browser?
3. Why did you choose this database and this API style? What would you lose with the alternative?

## Security

4. Show me the code that stops one user reading another user's data. Where's its test?
5. How would someone try prompt injection against your app? What stops it from doing damage?
6. What happens if the model's output contains HTML or a link to another site?
7. Which risk in your threat model worries you most, and why is the control enough?

## AI

8. Show me the system prompt. Why is each part there?
9. What does your app do when the model is slow, down or wrong?
10. How do you know your AI feature works? Show me the evaluation results.
11. What does it cost per request and per month, and how did you work it out?
12. Would a smaller or local model work? How would you find out?

## Code you didn't write

13. (The assessor points at a function an AI tool helped write.) Explain this line by line.
14. What would break if this line were deleted?
15. Which test would fail if this function returned the wrong thing?

## Teamwork

16. Show me a pull request you reviewed, and a comment you made that changed the code.
17. What would you do differently if you started the project again?
