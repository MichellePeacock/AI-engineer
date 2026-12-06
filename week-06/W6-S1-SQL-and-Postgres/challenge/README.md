# Session challenge: Sales insights

25 minutes to start  ·  individual  ·  finish before Session 2

Answer the sales manager's questions with GROUP BY and aggregates: total spend per customer, order counts, average order value, items per order and the most popular product. Then expose two of them as safe Express endpoints.

## What you need to deliver

- Five aggregate queries in insights.sql, each with the expected output in a comment
- At least one query using HAVING
- GET /api/insights/top-customers?limit=3 returning JSON, with limit as a parameter
- limit validated as a whole number from 1 to 50, with a 400 otherwise

## Stretch goal

Add a view (CREATE VIEW) for customer totals and query it from Express.

## This challenge brings together

1. Tables, keys and constraints
2. Joins and aggregates
3. Parameterised queries from Node

## Submission

Share the link to your GitHub repository with your trainer.
