# Development Log

| Date | Cycle | What I built | Bugs / lessons |


### Cycle 1 — Backend foundation

- Set up the Express application with CORS, JSON parsing, and a health-check endpoint.
- Configured MongoDB connection using Mongoose and environment variables.
- Implemented centralized 404 and error-handling middleware.
- Verified MongoDB connection, `/api/health`, and 404 handling locally.

### Cycle 2 — Incident model and transition rules

- Defined allowed incident severities, statuses, and lifecycle transitions.
- Created a reusable function to validate status transitions.
- Implemented the Mongoose Incident schema with validation rules, an embedded timeline, timestamps, and database indexes.
- Verified that the backend starts successfully.

### Cycle 3 — Create and list incident APIs

- Implemented the POST endpoint to create incidents with server-controlled initial status and timeline.
- Implemented the GET endpoint to retrieve incidents with optional status and severity filters.
- Tested successful creation, validation errors, filter combinations, and MongoDB persistence using Thunder Client.