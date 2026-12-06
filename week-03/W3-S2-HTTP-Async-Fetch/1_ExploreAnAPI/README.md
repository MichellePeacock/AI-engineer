# Exercise 1: Explore an API

20 minutes · individual or pairs

## User story

As a developer, I want to inspect API requests and responses directly, so I understand exactly what my code will receive.

## Brief

Use curl and the browser to call the GitHub API. Find your own profile and repositories, compare a found and a not-found user, and read the headers.

Record what you find in answers.md.

## Acceptance criteria

- curl -i used to fetch your own GitHub profile
- The status code, content type and rate-limit headers recorded
- A request for a user that doesn't exist, and its status code
- Your repos fetched, and three fields you could display named
- The same request found in the Network tab of DevTools

## Suggested steps

1. Open a terminal and run the curl commands in the README
2. Record the status, headers and fields in answers.md
3. Try a username that doesn't exist
4. Open the URL in the browser and find the request in the Network tab
5. Commit answers.md

## Commands

Replace `your-username` with your GitHub username.

```bash
curl -i https://api.github.com/users/your-username
curl -i https://api.github.com/users/this-user-does-not-exist-12345
curl https://api.github.com/users/your-username/repos
```

## Rate limits

Without a key, GitHub allows 60 requests an hour from each IP address, and everyone in the classroom shares one. If you see a 403 or 429, read the `x-ratelimit-reset` header and use the sample files in the next exercise instead.
