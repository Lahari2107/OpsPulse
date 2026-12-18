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

### Cycle 4 — Get, update and delete incident APIs

- Implemented GET by ID, PUT update, and DELETE endpoints for individual incidents.
- Added a reusable helper to retrieve incidents or return a 404 error.
- Restricted updates to editable fields and prevented editing closed incidents.
- Tested successful retrieval, invalid IDs, updates, validation errors, and deletion using Thunder Client.

### Cycle 5 — Status transitions and incident timeline

- Implemented the PATCH endpoint to change incident statuses.
- Enforced allowed lifecycle transitions using the transition validation utility.
- Added timeline entries to record every status change, including notes and timestamps.
- Implemented resolution timestamp handling when resolving and reopening incidents.
- Tested valid and invalid transitions, closed-incident restrictions, and invalid status values using Thunder Client.

### Cycle 6 — Dashboard statistics API

- Implemented the GET endpoint to retrieve dashboard statistics.
- Used MongoDB aggregation to calculate incident counts by status and severity.
- Calculated average resolution time using aggregation operators.
- Tested the statistics endpoint and verified the results against existing incident records.

### Cycle 7 — Automated testing

- Added unit tests to verify allowed and rejected incident status transitions.
- Added API integration tests using Jest and Supertest.
- Tested incident creation, validation, retrieval, status transitions, and dashboard statistics.
- Used a separate MongoDB test database to prevent tests from modifying development data.
- Successfully executed all 15 automated tests across 2 test suites.

### Cycle 8 — React client setup

- Created the React frontend using Vite.
- Installed Axios for making HTTP requests to the backend.
- Configured the Vite development proxy to forward API requests to Express.
- Cleaned up the default Vite template and created the initial OpsPulse component.
- Verified that the frontend runs successfully at localhost:5173.

### Cycle 9 — Incident list and filters

- Created a centralized Axios API layer for communicating with the backend.
- Implemented reusable React components for incident listing and status/severity filtering.
- Connected the frontend to the existing MongoDB incident records through the Express API.
- Verified incident retrieval and status filtering in the browser.
        
### Cycle 10 — Incident creation form

- Created a reusable React form for reporting and editing incidents.
- Connected the form to the backend API to save new incidents.
- Implemented loading feedback and server-side validation error display.
- Tested successful incident creation and invalid title validation.

### Cycle 11 — Incident detail panel

- Added an incident detail panel with status transition actions and timeline history.
- Connected edit and delete actions to the existing incident APIs.
- Displayed only valid next-status actions and made closed incidents read-only.
- Tested status transitions, editing, validation errors, and deletion through the UI.

### Cycle 12 — Dashboard and styling

- Added a dashboard statistics bar showing total incidents, status counts, severity counts, and average resolution time.
- Connected dashboard statistics to the backend and refreshed them alongside the incident list.
- Styled the application with a responsive two-column layout, cards, badges, forms, and timeline.
- Verified that dashboard counts update after creating and changing an incident's status.

### Cycle 13 — Superseded

- The original Cycle 13 was replaced by Part 2 of the build guide, which introduced a revised final 12-hour implementation and submission workflow.
- Continued with Cycles 14–19 under the revised plan.

### Cycle 14 — Seed data

- Added a seed script to populate MongoDB with nine realistic sample incidents.
- Generated incident timelines, creation timestamps, and resolution timestamps from status history.
- Included incidents across all four severity levels and different lifecycle states, including a reopened incident.
- Verified the seeded data through the dashboard statistics.

### Cycle 15 — Animations and transitions

- Kept the incident list mounted during data refreshes to prevent unnecessary flickering and repeated entrance animations.
- Added staggered fade-up animations to incident cards.
- Added a slide-in animation to the incident detail panel.
- Added hover and click transitions for cards, buttons, statistics, and badges.
- Added reduced-motion support for accessibility.
- Tested animations, status updates, filtering, and reduced-motion behavior.

### Cycle 16 — Overdue SLA badge

- Defined assumed resolution SLA limits for each incident severity: SEV1 (1 hour), SEV2 (4 hours), SEV3 (24 hours), and SEV4 (72 hours).
- Implemented frontend logic to identify overdue incidents based on their creation time and current status.
- Added red Overdue badges to the incident list and detail panel.
- Added safeguards for missing incidents, invalid dates, future dates, invalid statuses, and unknown severity values.
- Verified overdue badge visibility using seeded incidents.
- Confirmed that resolved incidents do not display the overdue badge and that resolving an overdue incident removes its badge.

### Cycle 17 — Incident search

- Added backend search by incident title and service using case-insensitive substring matching.
- Escaped special regex characters and validated search input, including type and maximum length.
- Added automated tests for case-insensitive search, special characters, and combining search with status filters.
- Created a reusable `useDebounce` React hook with a 300ms delay to prevent unnecessary API requests while typing.
- Added a search input to the incident filters.
- Verified search functionality and debouncing through manual browser testing.
- Extracted `buildFilter(query)` to separate query validation and filter construction from incident retrieval.
- Verified all 18 backend tests passed after implementation and refactoring.


### Cycle 18 — Security hardening

- Added Helmet middleware to set security-related HTTP response headers.
- Added API rate limiting using express-rate-limit (500 requests per client per 15-minute window).
- Applied rate limiting to `/api` routes.
- Added automated tests verifying Helmet security headers.
- Manually verified that rate limiting returns 429 after exceeding the configured request limit.
- Verified the complete backend test suite passed (19 tests).

### Cycle 19 — Final polish and submission

- Completed a final application bug sweep covering incident creation, validation, deletion, search, filtering, status transitions and responsive layout.
- Verified database seeding produces nine sample incidents consistently.
- Ran the complete backend test suite successfully: 3 suites and 20 tests passed.
- Expanded the README with project overview, features, technology stack, architecture, API reference, setup instructions, testing and known limitations.
- Added seven application screenshots covering the dashboard, incident list, search, validation, incident details, backend tests and API health check.
- Reviewed the README Markdown preview and verified screenshot references.
- Confirmed the real server environment file is ignored by Git.