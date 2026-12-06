# Exercise 3: Inject and fix

20 minutes · individual or pairs

## User story

As a developer, I want to understand how SQL injection works, so I never ship code that allows it.

## Brief

The starter API has a customer search built by joining strings together. Run the attacks in the README to list every customer and then to delete a table, on your own local copy only.

Then fix the search with a parameterised query and the sort option with an allow-list, and make the tests pass.

## Acceptance criteria

- You ran the attacks and recorded what each one did
- The search uses $1 parameters
- The sort option uses an allow-list of column names
- npm test passes, including the injection tests
- A comment explains in your own words why parameters prevent injection

## Suggested steps

1. Load seeds.sql into a sales database and set DATABASE_URL in .env
2. Start the server and run the attack URLs
3. Reload the seeds, then fix the search
4. Fix the sort with an allow-list
5. Run npm test, then commit

## Setup

```bash
psql -U postgres -c "CREATE DATABASE sales;"
psql -U postgres -d sales -f ../2_SalesJoins/seeds.sql
cp .env.example .env        # check the password matches your Postgres
npm install
npm start
```

## The attacks (your own local database only)

```bash
# 1. A normal search
curl "http://localhost:3001/api/customers?name=Alice%20Johnson"

# 2. Return every customer:  ' OR '1'='1
curl "http://localhost:3001/api/customers?name=x'%20OR%20'1'%3D'1"

# 3. Delete a table:  '; DROP TABLE order_items; --
curl "http://localhost:3001/api/customers?name=x';%20DROP%20TABLE%20order_items;%20--"

# 4. The sort option
curl "http://localhost:3001/api/customers?name=x'%20OR%20'1'%3D'1&sort=country"
```

After attack 3, reload `seeds.sql` to get the table back. Then fix the code and run `npm test`.

Only ever try attacks like these on systems you own. Testing other people's systems without permission is a crime under the Computer Misuse Act 1990.
