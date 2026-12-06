# Exercise 2: Sales joins

20 minutes · individual or pairs

## User story

As a sales manager, I want to see customers, their orders and what they bought, so I can understand who buys what.

## Brief

Load the sales database from seeds.sql, then write the four queries in queries.sql: customers with their orders, orders over £1000, order items by date, and who bought a laptop.

Check each result against the expected row counts in the README.

## Acceptance criteria

- seeds.sql loads without errors
- Query 1 uses LEFT JOIN and includes the customer with no orders
- Query 2 joins customers and orders and filters with WHERE
- Query 3 sorts by order date, newest first
- Query 4 chains two joins, and every result matches the expected row count

## Suggested steps

1. Create a sales database and load seeds.sql
2. Write query 1 and compare the row count
3. Write queries 2 and 3
4. Write query 4 with two joins
5. Commit queries.sql

## Load the data

```bash
psql -U postgres -c "CREATE DATABASE sales;"
psql -U postgres -d sales -f seeds.sql
```

## Expected row counts

| Query | Rows |
| --- | --- |
| 1. Every customer with their orders (LEFT JOIN) | 7 |
| 2. Orders over £1000 with the customer | 3 |
| 3. Every order item with its order date, newest first | 16 |
| 4. Customers who bought a laptop | 3 |
