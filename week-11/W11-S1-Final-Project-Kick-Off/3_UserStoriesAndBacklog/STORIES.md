# User stories

Write at least eight stories. Each has an ID, a MoSCoW priority, the story, and at least two
Given/When/Then acceptance criteria. Mark stories that involve the AI feature with **AI:** yes,
and give each of them at least one criterion for when the AI fails, refuses or is unsure.

## S1: Ask a question about the course

**Priority:** Must
**AI:** yes

As a learner, I want to ask a question about this week's material, so that I can get unstuck without waiting for my trainer.

Acceptance criteria:
- Given I'm logged in, when I ask a question the course material answers, then I see an answer with links to the sources it used
- Given I ask about something the material doesn't cover, when the answer comes back, then it says it doesn't know instead of guessing
- Given the AI service fails, when I ask a question, then I see a friendly error and my question isn't lost
