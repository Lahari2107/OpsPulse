# OpsPulse

**A production incident tracking system built with the MERN stack.**

OpsPulse is a full-stack web application designed to help teams report, track, investigate, and resolve production incidents through a structured incident lifecycle.

It provides a centralized dashboard for monitoring incidents, filtering and searching records, tracking resolution progress, and identifying incidents that exceed their assumed Service Level Agreement (SLA) targets.

## Problem Statement

Production incidents can be difficult to manage when information is scattered across different tools or communication channels. Teams need a centralized way to record incidents, monitor their status, maintain investigation history, and track resolution progress.

## Solution

OpsPulse provides a centralized incident management interface with:

- Incident creation, editing, viewing, and deletion.
- Severity and status-based filtering.
- Search by incident title or service.
- Controlled incident status transitions.
- Timeline history for incident activity.
- Dashboard statistics and average resolution time.
- SLA-based overdue indicators.
- Automated backend API tests and security middleware.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API Communication | Axios, REST API |
| Testing | Jest, Supertest |
| Security | Helmet, express-rate-limit |
| Development Tools | Git, GitHub, VS Code, Thunder Client |

### Key Dependencies

- **React:** Builds the interactive user interface.
- **Express.js:** Handles backend routes and HTTP requests.
- **Mongoose:** Defines the incident data model and communicates with MongoDB.
- **Axios:** Connects the React frontend to the backend API.
- **Jest and Supertest:** Test backend logic and API endpoints.
- **Helmet:** Adds security-related HTTP headers.
- **express-rate-limit:** Limits repeated API requests.

## Features

### Incident Management
- Create incidents with a title, service, severity, reporter, and description.
- View incident details and update editable fields.
- Delete incidents when required.
- Prevent editing closed incidents.

### Incident Lifecycle
- Supports four statuses: Open, Investigating, Resolved, and Closed.
- Enforces valid status transitions on the backend.
- Records status changes and investigation notes in an incident timeline.
- Tracks resolution timestamps.

### Dashboard
- Displays total incident count.
- Shows incident counts grouped by status and severity.
- Calculates average resolution time.

### Search and Filtering
- Search incidents by title or service.
- Perform case-insensitive searches.
- Combine search with status and severity filters.
- Debounce search input to reduce unnecessary API requests.

### SLA Monitoring
- Displays an overdue badge for unresolved incidents exceeding their assumed severity-based resolution targets.
- Uses different resolution targets for each severity level.

### User Interface
- Responsive layout for desktop and mobile screens.
- Entrance animations and interactive transitions.
- Respects reduced-motion accessibility preferences.
- Displays loading, validation, and error states.

### Security and Testing
- Helmet security headers.
- API rate limiting.
- Automated backend unit and integration tests.
- Sample incident data through a database seed script.

## Incident Lifecycle

OpsPulse follows a controlled incident lifecycle.

| Current Status | Allowed Next Status |
|---|---|
| Open | Investigating |
| Investigating | Resolved |
| Resolved | Investigating, Closed |
| Closed | None |

### Lifecycle Flow

```text
Open
  |
  v
Investigating
  |
  v
Resolved
  |
  +------> Investigating (Reopen)
  |
  v
Closed
```

The backend validates every status transition before saving it. Invalid transitions are rejected, and closed incidents cannot be modified or transitioned further.

Each status change is recorded in the incident timeline along with its timestamp and any accompanying note.

## Project Architecture

OpsPulse follows a client-server architecture.

### Folder Structure

```text
opspulse/
├── client/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       ├── App.jsx
│       ├── constants.js
│       └── index.css
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── seed.js
│   │   └── server.js
│   │
│   ├── tests/
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   ├── CODE0_LOG.md
│   └── DEV_LOG.md
│
└── README.md
```

### Request Flow

1. The user interacts with the React frontend.
2. Axios sends an HTTP request to the Express backend.
3. Express routes direct the request to the appropriate controller.
4. Controllers validate input and apply application logic.
5. Mongoose communicates with MongoDB Atlas.
6. The backend returns a JSON response.
7. React updates the interface with the returned data.

### Design Decisions

- **Separation of concerns:** Routes, controllers, models, and middleware have separate responsibilities.
- **Centralized error handling:** Backend errors are handled through shared middleware.
- **Server-side validation:** The backend remains the source of truth for data validation and status transitions.
- **Embedded timeline:** Incident history is stored alongside its incident record.
- **Reusable frontend components:** Forms, filters, incident lists, details, and dashboard statistics are maintained separately.
- **Environment configuration:** Database connection strings and other environment-specific settings are kept outside committed source code.

## API Reference

Base URL (local development):

```text
http://localhost:5000/api
```

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks backend availability |

### Incident Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/incidents` | Create an incident |
| GET | `/incidents` | List incidents |
| GET | `/incidents/:id` | Retrieve an incident |
| PUT | `/incidents/:id` | Update an incident |
| DELETE | `/incidents/:id` | Delete an incident |
| PATCH | `/incidents/:id/status` | Change incident status |
| GET | `/incidents/stats` | Retrieve dashboard statistics |

### Search and Filtering

The incident listing endpoint supports optional query parameters:

| Parameter | Description |
|---|---|
| `status` | Filter by incident status |
| `severity` | Filter by severity |
| `search` | Search incident title and service |

Example:

```text
GET /api/incidents?status=open&severity=SEV1&search=payment
```

### Incident Creation Example

```json
{
  "title": "Payment processing failure",
  "service": "payments-api",
  "severity": "SEV1",
  "reporter": "Lahari",
  "description": "Payment requests are failing."
}
```

New incidents are created with the initial status `open`.

### Error Handling

The API uses appropriate HTTP status codes, including:

- `200` — Successful request.
- `201` — Resource created.
- `204` — Resource deleted successfully.
- `400` — Invalid input or request parameters.
- `404` — Resource or route not found.
- `409` — Invalid state transition or restricted operation.
- `429` — Rate limit exceeded.
- `500` — Internal server error.

Errors are returned as JSON messages.

## Getting Started

Follow these steps to run OpsPulse locally.

### Prerequisites

Make sure you have:

- Node.js 20 or later.
- npm (included with Node.js).
- Git.
- A MongoDB Atlas account or a local MongoDB instance.

### 1. Clone the Repository

```bash
git clone https://github.com/Lahari2107/opspulse.git
cd opspulse
```

### 2. Configure the Backend

Open a terminal in the `server` directory:

```bash
cd server
npm install
```

Create your environment file by copying the example:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

Open `server/.env` and configure the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
MONGODB_URI_TEST=your_test_database_connection_string
```

Replace the placeholder values with your own MongoDB connection strings. Use a separate database for automated tests.

### 3. Configure the Frontend

Open another terminal in the project root:

```bash
cd client
npm install
```

### 4. Seed the Database (Optional)

To populate the database with sample incidents, run this command from the `server` directory:

```bash
npm run seed
```

**Warning:** The seed script deletes existing incidents in the database specified by `MONGODB_URI` before inserting sample data. Do not run it against a database containing data you need to preserve.

### 5. Start the Backend

From the `server` directory:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 6. Start the Frontend

From the `client` directory, in a separate terminal:

```bash
npm run dev
```

Open the Vite development URL shown in the terminal, usually:

```text
http://localhost:5173
```

### 7. Run Backend Tests

From the `server` directory:

```bash
npm test
```

The automated tests use `MONGODB_URI_TEST`. Make sure it points to a separate test database so that test operations do not affect your development data.

## Testing

OpsPulse uses Jest and Supertest for backend unit and integration testing.

### Test Coverage

- Incident creation and input validation.
- Retrieving, updating, and deleting incidents.
- Incident status transition rules.
- Timeline updates.
- Dashboard statistics.
- Search and filtering, including special characters.
- Security headers.
- Rate-limit response headers.

### Run the Tests

From the `server` directory:

```bash
npm test
```

### Latest Test Results

The final backend test run completed successfully:

```text
Test Suites: 3 passed, 3 total
Tests:       20 passed, 20 total
Snapshots:   0 total
```

Frontend functionality was also manually verified, including form validation, search, filtering, incident lifecycle operations, responsive layout, and SLA indicators.

## Known Limitations

- **No authentication:** The application does not currently implement user accounts, login, or role-based access control.
- **No pagination:** All matching incidents are currently retrieved in a single request.
- **Assumed SLA targets:** Severity-based resolution targets are illustrative and may need customization for real operational environments.
- **SLA refresh behavior:** Overdue status is calculated when React renders. It does not update automatically at regular intervals.
- **Basic search:** Search uses case-insensitive substring matching on incident titles and service names rather than full-text search.
- **In-memory rate limiting:** Rate-limit data is maintained within the server process and is not shared across multiple backend instances.
- **Seed script behavior:** Running the seed script deletes existing incidents in the configured database before inserting sample records.
- **Duplicated status definitions:** Status and transition definitions exist on both frontend and backend. The backend remains authoritative.
- **Development configuration:** The frontend currently uses Vite's development proxy. Production deployment would require appropriate API URL and CORS configuration.
- **Frontend testing:** Frontend behavior has been manually tested; automated frontend tests have not yet been implemented.

## Development Workflow

OpsPulse was developed incrementally using a cycle-based workflow.

- Implemented features in separate Git branches.
- Used descriptive commit messages to track changes.
- Created pull requests for feature integration.
- Reviewed changes before merging them into `main`.
- Used merge commits to preserve pull request history.
- Maintained development notes in `docs/DEV_LOG.md`.
- Documented AI-assisted reviews and decisions in `docs/CODE0_LOG.md`.
- Verified backend functionality through automated tests and manual frontend testing.

The `main` branch was maintained as the integration branch for completed and tested work.

## Future Improvements

Potential enhancements for future versions include:

- User authentication and role-based access control.
- Pagination and improved database query optimization.
- Configurable SLA policies and automatic overdue notifications.
- Real-time incident updates using WebSockets.
- Advanced analytics and incident trend visualizations.
- Automated frontend testing.
- Persistent, distributed rate limiting using Redis.
- Production deployment with configurable environments.
- Incident assignment and team collaboration features.

## AI-Assisted Development

AI tools were used as development assistants during the implementation and review of OpsPulse.

They helped with:
- Reviewing application logic and identifying potential edge cases.
- Reviewing SLA calculation logic.
- Evaluating backend security middleware and rate-limiting configuration.
- Identifying opportunities to improve automated test coverage.

AI-generated suggestions were reviewed before implementation. Technical decisions were validated through code inspection, manual testing, and automated backend tests.

The development process and AI-assisted tasks are documented in `docs/CODE0_LOG.md`.

## Author

**Ch Venkata Kanthi Lahari**

- Project Repository: https://github.com/Lahari2107/opspulse

## Application Screenshots

### Dashboard
Overview of incident statistics and the incident management interface.

![OpsPulse Dashboard](docs/screenshots/dashboard.png)

### Incident List
Displays incidents with their severity, status, and SLA indicators.

![Incident List](docs/screenshots/incident-list.png)

### Search and Filters
Demonstrates searching and filtering incidents.

![Search and Filters](docs/screenshots/search-filters.png)

### Incident Validation
Displays form validation when invalid incident information is submitted.

![Form Validation](docs/screenshots/validation-error.png)

### Incident Details and Timeline
Shows incident information, available status actions, and activity history.

![Incident Details](docs/screenshots/incident-details.png)

### Backend Test Results
Displays the successful automated backend test execution.

![Backend Tests](docs/screenshots/test-results.png)

### Backend Health Check
Demonstrates a successful response from the Express health-check endpoint.

![API Health Check](docs/screenshots/api-health.png)