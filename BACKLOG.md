# Product Backlog

Ordered by the Product Owner. The audience picks the story in Sprint Planning (live demo).

## US-1: Greeting by name

As a user, I want a greeting with my name, so the app feels personal.

**Acceptance Criteria**
- `GET /api/greet?name=Enaro` returns status 200 and `{ "greeting": "Hello, Enaro!" }`
- `GET /api/greet` (no name) returns `{ "greeting": "Hello, friend!" }`

## US-2: Know which version is running

As an operator, I want to see which version is running, so I can tell what is deployed.

**Acceptance Criteria**
- `GET /api/version` returns status 200 and a JSON object with `version` and `environment`
- Both values match what `GET /` already reports

## US-3: Greeting in Arabic

As an Arabic-speaking user, I want the greeting in Arabic.
Do this after US-1.

**Acceptance Criteria**
- `GET /api/greet?name=Enaro&lang=ar` returns `{ "greeting": "مرحباً، Enaro!" }`
- Without `lang`, the English greeting from US-1 is unchanged

## Definition of Done

Written by the audience during Sprint Planning. Paste it here.
