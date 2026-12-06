# Data model

## Entities

| Table | What it stores | Owned by | Personal data? |
| --- | --- | --- | --- |
| users | | themselves | email, name |
| | | | |

## Diagram

```mermaid
erDiagram
  users ||--o{ notes : owns
  notes ||--o{ note_chunks : "split into"
```

## Rules the database enforces

- (not null, unique, foreign keys, check constraints)

## Indexes, and the queries they serve

## Seed data

Realistic but fake. Never real people's data.
