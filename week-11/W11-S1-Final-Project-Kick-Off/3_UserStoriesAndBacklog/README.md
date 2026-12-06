# Exercise 3: Stories and backlog

20 minutes · individual or pairs

## User story

As a team, we want a prioritised backlog, so everyone knows what to build first and what we won't build.

## Brief

Write at least eight stories in STORIES.md with MoSCoW priorities and Given/When/Then criteria, including failure criteria for every AI story.

Run the checker, then create an issue for each story on a GitHub project board and assign the Musts.

## Acceptance criteria

- At least eight stories, each with a priority and two or more criteria
- Every AI story has a failure criterion
- At least one Won't, and no more than half Musts
- npm test passes
- Every story is an issue on the board; Musts assigned

## Suggested steps

1. Brainstorm the user journey
2. Write the stories
3. Prioritise with MoSCoW
4. Run the checker
5. Create and assign issues

## Check your stories

```bash
npm install
npm test
```

The test checks the format: at least eight stories, MoSCoW priorities, Given/When/Then criteria, failure criteria for AI stories, and scope control. Then turn each story into a GitHub issue on your project board.
