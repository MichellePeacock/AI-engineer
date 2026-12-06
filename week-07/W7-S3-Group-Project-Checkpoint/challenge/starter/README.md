# Group project, part 1: the back end

Start from the templates in `1_TeamRepoSetup` and `2_ADRAndContract`.

## Suggested repo layout

```
.github/            workflows, templates
docs/
  adr/ADR-001-database-and-api.md
  API-CONTRACT.md
server/             your API (app.js, server.js, models, routes or schema)
  tests/
README.md
```

Week 8 adds a `client/` folder with the React front end.

## Definition of done

- Every contract operation implemented and tested
- CI green on main
- Deployed on Render, with the API URL in the README
- Each member has authored at least two merged pull requests and reviewed at least two
