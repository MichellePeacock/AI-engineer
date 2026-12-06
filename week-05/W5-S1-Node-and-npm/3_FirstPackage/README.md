# Exercise 3: Your first package

20 minutes · individual or pairs

## User story

As a developer, I want to set up a project with npm properly, so others can install and run it, and my secrets stay out of Git.

## Brief

Create an npm project that uses the figlet package to print a banner. Add start and banner scripts, read the banner text from an environment variable, and set up .gitignore and .env.example.

Before installing, check figlet's npm page and record what you checked.

## Acceptance criteria

- package.json with start and banner scripts
- figlet installed as a dependency, and package-lock.json committed
- The banner text comes from process.env.BANNER_TEXT, loaded with --env-file
- .gitignore excludes node_modules and .env; .env.example is committed
- CHECKS.md records figlet's downloads, repository and the result of npm audit

## Suggested steps

1. Run npm init -y in 3_FirstPackage
2. Check figlet on npmjs.com, then npm install figlet
3. Write index.js and the scripts
4. Create .env, .env.example and .gitignore
5. Run npm audit, record your checks, then commit and confirm .env isn't in git status

## Commands

```bash
npm init -y
npm install figlet
npm audit
npm run banner
```

`demo/` has a finished version. Build your own first.

## CHECKS.md

Record: the package name exactly as published, weekly downloads, the linked repository, when it was last published, and what `npm audit` reported.
