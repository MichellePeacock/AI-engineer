# API contract

Base URL: `https://your-api.onrender.com`

Authentication: `Authorization: Bearer <JWT>` from POST /api/auth/login

## REST (delete this section if you chose GraphQL)

| Method | Path | Who | Request body | Success | Errors |
| --- | --- | --- | --- | --- | --- |
| POST | /api/auth/register | anyone | `{ email, password }` | 201 `{ user, token }` | 400, 409 |
| POST | /api/auth/login | anyone | `{ email, password }` | 200 `{ user, token }` | 401 |
|  |  |  |  |  |  |

## GraphQL (delete this section if you chose REST)

```graphql
type Query {
  me: User          # logged-in user, or null
}

type Mutation {
  register(email: String!, password: String!): AuthPayload!
}
```

| Operation | Who | Errors |
| --- | --- | --- |
| me | anyone | none |
|  |  |  |

## Data shapes

```json
{
  "user": { "id": "...", "email": "..." }
}
```

## Changes

Changes to this contract go through a pull request, reviewed by the whole team.
