# RLS tests

For each check, record the command or steps, the expected result, and the actual result.

| Check | Expected | Actual |
| --- | --- | --- |
| Anonymous visitor reads posts | Published posts only |  |
| Anonymous visitor inserts a post | Rejected |  |
| Alice reads Bob's draft | Not returned |  |
| Alice updates Bob's post | 0 rows changed |  |
| Alice changes her post's author_id to Bob | Rejected |  |
| Alice deletes Bob's post | 0 rows changed |  |
