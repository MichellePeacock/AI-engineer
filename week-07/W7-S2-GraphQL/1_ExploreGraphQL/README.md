# Exercise 1: Explore a GraphQL API

20 minutes · individual or pairs

## User story

As a developer, I want to query a GraphQL API directly, so I understand what my code will send and receive.

## Brief

Use the Countries API to answer the questions in queries.graphql: from a single country to every country on a continent with its languages.

Then run one query from Node with fetch and variables, and handle the errors array.

## Acceptance criteria

- Five queries written and run, each returning only the fields asked for
- At least two queries use variables
- A nested query returns a continent's countries and their languages
- query.js runs a query with fetch and prints the result
- query.js prints a friendly message when the errors array isn't empty

## Suggested steps

1. Open the API in a browser to use its built-in explorer
2. Write queries 1 to 3 in queries.graphql
3. Add variables for queries 4 and 5
4. Complete query.js and run it with node
5. Commit

## The API

https://countries.trevorblades.com/graphql. Open it in a browser for an interactive explorer with autocomplete.

## From the terminal

```bash
curl -s https://countries.trevorblades.com/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ country(code: \"GB\") { name capital emoji } }"}'
```

## From Node

```bash
node query.js FR
```
