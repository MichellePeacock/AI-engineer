# Exercise 2: Repo finder

20 minutes · individual or pairs

## User story

As a user, I want to type a GitHub username and see their public repositories, so I can explore their work.

## Brief

Complete the repo finder: on submit, fetch the user's repositories with async and await, then render each one as a list item with its name, description and a link.

If you hit the rate limit, switch the URL to data/repos-sample.json.

## Acceptance criteria

- Submitting a username fetches their repos with async and await
- Each repo shows its name, description and a link to it on GitHub
- Everything is rendered with createElement and textContent
- Repos with no description show 'No description'
- The fetch logic lives in its own function, separate from rendering

## Suggested steps

1. Open 2_RepoFinder with Live Server
2. Write getRepos(username) using fetch, async and await
3. Write renderRepos(repos)
4. Connect them in the form's submit handler
5. Test with your username and octocat, then commit

## Files

- `js/app.js`: write `getRepos` and `renderRepos` here
- `data/repos-sample.json`: sample data for when you hit the rate limit

To use the sample, change the URL to `data/repos-sample.json`.
