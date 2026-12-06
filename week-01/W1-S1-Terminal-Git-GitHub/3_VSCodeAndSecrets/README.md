# Exercise 3: Set up your course workspace

20 minutes · individual or pairs

## User story

As a learner, I want a clean, safe workspace so my weekly work is organised and my secrets never reach GitHub.

## Brief

Create your course folders, clone the class repo, and start your week 1 challenge repo from VS Code.

Prove your .gitignore works by creating a .env file with a fake key that Git never sees.

## Acceptance criteria

- ai-engineer folder in your home directory with class-repo, class-work and projects
- Class repo cloned, and git pull runs without errors
- projects/week-01-challenge is a Git repo with a .gitignore listing .env
- A .env with FAKE_API_KEY=123 that git status does not show
- First commit pushed to GitHub from the Source Control panel

## Suggested steps

1. mkdir the course folders in your home directory
2. git clone the class repo into class-repo
3. Create week-01-challenge, open it with code . and run git init
4. Add .gitignore first, then .env with a fake key, and check git status
5. Commit and push from Source Control to a new empty GitHub repo

## Files in this folder

- `example.gitignore`: a starter `.gitignore`. Copy it into your project and rename it to `.gitignore`.
- `.env.example`: shows the names of the secrets a project needs, with no real values. Safe to commit.

## Check your work

```bash
git status
```

`.env` must **not** appear in the list. If it does, run `git rm --cached .env`, make sure `.env` is in `.gitignore`, and commit again.
