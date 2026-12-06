# Exercise 1: Bookshop in the shell

20 minutes · individual or pairs

## User story

As a bookshop owner, I want to query my stock flexibly, so I can find books by genre, author and availability.

## Brief

Load seed.js into a bookshop database, then write the eight queries in queries.js, from simple finds to updates on nested fields and arrays.

Check your results against the expected counts in the README.

## Acceptance criteria

- seed.js loads 10 books
- Queries use $gt, $in and $or at least once each
- An update uses $inc and another uses $push
- A query filters on a nested field with dot notation
- Every result matches the expected count

## Suggested steps

1. Connect with mongosh (Atlas or local)
2. Load seed.js
3. Write queries 1 to 4 and check the counts
4. Write the updates, 5 to 8
5. Commit queries.js

## Connect

Either create a free cluster on MongoDB Atlas (add your IP under Network Access, and a database user), or run MongoDB locally:

```bash
# Docker
docker run -d --name mongo -p 27017:27017 mongo:8

# then
mongosh "mongodb://localhost:27017/bookshop"
```

For Atlas, use the connection string from Connect, then Shell, and add `/bookshop` before the `?`.

```
load("seed.js")
```

## Expected counts

| Query | Result |
| --- | --- |
| 1. Books in stock | 8 |
| 2. Books under £10 | 5 |
| 3. Sci-fi or fantasy | 6 |
| 4. By authors born before 1950 | 6 |
| 5. After restocking Dune by 5 | Dune's stock is 7 |
| 6. After adding the tag "award-winner" to The Left Hand of Darkness | its tags include it |
| 7. Titles and prices only, cheapest first | 10 documents with just title and price |
| 8. Delete books with no stock and published before 1960 | 1 deleted |
