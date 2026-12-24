
# DevTrack

### Developer Issue & Bug Tracking System

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=node.js)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)
![Tests](https://img.shields.io/badge/Tests-17%20Passing-brightgreen)
![Status](https://img.shields.io/badge/Status-Functional%20MVP-blue)

DevTrack is a full-stack MERN application designed to help
developers report, prioritize, track, and resolve software
issues through a centralized workspace.

Developed as part of the **Frigga Cloud Software Developer
Intern Technical Assessment**.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [REST API Documentation](#rest-api-documentation)
- [Data Model](#data-model)
- [Application Screenshots](#application-screenshots)
- [Testing and Verification](#testing-and-verification)
- [CodeZero AI Experience](#codezero-ai-experience)
- [Technical Challenges](#technical-challenges)
- [Security Practices](#security-practices)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Demo](#demo)
- [Developer](#developer)

---

## Project Overview

### Problem Statement

Managing software bugs through emails, informal messages,
and spreadsheets can lead to missed issues, duplicated work,
unclear priorities, and inefficient development workflows.

### Proposed Solution

DevTrack provides a centralized issue management platform
where developers can create, monitor, update, prioritize,
and resolve development issues.

The application combines an interactive React frontend,
a RESTful Express backend, and persistent MongoDB storage.

### Project Objectives

- Simplify software issue management.
- Provide clear visibility into issue status and priority.
- Maintain persistent and structured issue records.
- Demonstrate modular full-stack application development.
- Implement reliable validation and error handling.
- Apply responsible AI-assisted development practices.

---

## Features

### Issue Management

- Create new development issues.
- View detailed issue information.
- Edit existing issues.
- Delete issues with confirmation.
- Track creation and modification timestamps.
- Maintain investigation and resolution notes.

### Status Management

- Open
- In Progress
- Resolved

### Priority Management

- Low
- Medium
- High

### Search and Filtering

- Search by issue title or description.
- Case-insensitive literal text search.
- Filter by status.
- Filter by priority.
- Combine multiple filters.
- Sort by newest, oldest, or recently updated.
- Server-side pagination.

### Dashboard Analytics

- Total issue count.
- Open issue count.
- In-progress issue count.
- Resolved issue count.
- Resolution progress percentage.
- High-priority issue monitoring.
- Recent issue overview.

### User Experience

- Responsive application layout.
- Reusable React components.
- Client-side form validation.
- Loading and empty states.
- API error messages.
- Success notifications.
- Delete confirmation.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 |
| Build Tool | Vite |
| Routing | React Router |
| Icons | Lucide React |
| Styling | CSS |
| Backend | Node.js and Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Fetch API |
| Backend Testing | Node.js Test Runner and Supertest |
| Code Quality | ESLint |
| Version Control | Git and GitHub |
| AI Assistance | CodeZero VS Code Extension |
| Development Environment | Visual Studio Code |

---

## System Architecture

DevTrack follows a modular client-server architecture
with separation between presentation, business logic,
validation, and database operations.

```mermaid
flowchart TD
    U[User] --> R[React Frontend]
    R --> C[Pages and Components]
    C --> A[Centralized API Service]
    A --> P[Vite Development Proxy]
    P --> E[Express REST API]
    E --> V[Routes and Validation]
    V --> CT[Controllers]
    CT --> M[Mongoose Models]
    M --> DB[(MongoDB Atlas)]
    E --> EH[Centralized Error Handler]
```

### Request Lifecycle

1. The user interacts with the React interface.
2. The frontend validates the input where applicable.
3. The centralized API service sends an HTTP request.
4. The Vite development proxy forwards the request.
5. Express routes the request to the appropriate controller.
6. Backend validation checks incoming data.
7. Mongoose performs the database operation.
8. The API returns a JSON response.
9. React updates the user interface.

The frontend never communicates directly with MongoDB.

---

## Project Structure

```text
devtrack-mern/
|
|-- backend/
|   |-- src/
|   |   |-- config/
|   |   |   `-- db.js
|   |   |-- controllers/
|   |   |   `-- issues.js
|   |   |-- middleware/
|   |   |   `-- errorHandler.js
|   |   |-- models/
|   |   |   `-- Issue.js
|   |   |-- routes/
|   |   |   `-- issues.js
|   |   |-- validation/
|   |   |   `-- issues.js
|   |   |-- app.js
|   |   `-- server.js
|   |-- tests/
|   |-- .env.example
|   |-- package.json
|   `-- package-lock.json
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- styles/
|   |   |-- utils/
|   |   |-- App.jsx
|   |   `-- main.jsx
|   |-- public/
|   |-- vite.config.js
|   |-- package.json
|   `-- package-lock.json
|
|-- docs/
|   `-- screenshots/
|
|-- CODE0_EXPERIENCE.md
|-- .gitignore
`-- README.md
```

### Architecture Responsibilities

| Module | Responsibility |
|---|---|
| Components | Reusable interface elements |
| Pages | Page-level state and workflows |
| Services | Centralized HTTP communication |
| Utilities | Validation, constants, and formatting |
| Routes | HTTP endpoint definitions |
| Controllers | Business logic and database operations |
| Models | Database schema and constraints |
| Validation | Request validation and field allowlisting |
| Middleware | Centralized error handling |
| Config | Database connection configuration |

---

## Installation and Setup

### Prerequisites

- Node.js 24 recommended
- npm
- Git
- MongoDB Atlas account or compatible MongoDB instance
- Visual Studio Code or another code editor

### 1. Clone the Repository

```bash
git clone https://github.com/Anshraj381/devtrack-mern.git
cd devtrack-mern
```

### 2. Configure the Backend

```bash
cd backend
npm ci
```

Create a `.env` file using `.env.example` as a reference.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS or Linux:

```bash
cp .env.example .env
```

Configure the environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
DEVTRACK_DNS_SERVERS=
```

Replace `your_mongodb_connection_string` with a valid
MongoDB connection URI pointing to the `devtrack` database.

For MongoDB Atlas:

1. Create a cluster.
2. Create a database user.
3. Allow your current IP address in Network Access.
4. Obtain the database connection URI.
5. Store the URI privately in the backend `.env` file.

`DEVTRACK_DNS_SERVERS` is optional. It can be configured
with comma-separated DNS servers if SRV resolution fails
in the local Node.js environment.

Never commit the actual `.env` file.

### 3. Start the Backend

From the backend directory:

```bash
npm run dev
```

Backend URL:

```text
http://127.0.0.1:5000
```

Health check:

```text
http://127.0.0.1:5000/api/health
```

Expected response:

```json
{
  "status": "ok"
}
```

### 4. Configure and Start the Frontend

Open a separate terminal from the repository root.

```bash
cd frontend
npm ci
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

The Vite development proxy forwards `/api` requests
to the local Express backend.

Both servers must remain running during development.

### 5. Generate a Production Build

```bash
cd frontend
npm run build
```

The generated frontend files are available in `dist/`.

A separate production hosting and API routing configuration
would be required for public deployment.

---

## REST API Documentation

Base URL:

```text
http://127.0.0.1:5000/api
```

### Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/issues` | Retrieve issues |
| POST | `/issues` | Create an issue |
| GET | `/issues/stats` | Dashboard statistics |
| GET | `/issues/:id` | Retrieve an issue |
| PATCH | `/issues/:id` | Partially update an issue |
| DELETE | `/issues/:id` | Delete an issue |

### Query Parameters

The issue listing endpoint supports:

| Parameter | Description | Default |
|---|---|---|
| q | Search title and description | None |
| status | Filter by issue status | All |
| priority | Filter by priority | All |
| sort | Sort order | newest |
| page | Page number | 1 |
| limit | Records per page, maximum 100 | 20 |

Supported sort values:

- `newest`
- `oldest`
- `recently-updated`

Example request:

```http
GET /api/issues?q=login&status=open&priority=high&page=1&limit=10
```

Example response structure:

```json
{
  "issues": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 0,
    "totalPages": 0
  }
}
```

### Create Issue

```http
POST /api/issues
Content-Type: application/json
```

Example request:

```json
{
  "title": "Login validation failure",
  "description": "Login form does not display validation errors.",
  "status": "open",
  "priority": "high",
  "resolutionNotes": ""
}
```

Successful response: `201 Created`

### Update Issue

```http
PATCH /api/issues/:id
Content-Type: application/json
```

Example request:

```json
{
  "status": "resolved",
  "resolutionNotes": "Updated the validation logic."
}
```

Successful response: `200 OK`

The frontend sends only modified fields during editing,
reducing unintended overwrites of unrelated fields.

### Delete Issue

```http
DELETE /api/issues/:id
```

Successful response: `204 No Content`

### Dashboard Statistics

```http
GET /api/issues/stats
```

Example response:

```json
{
  "total": 13,
  "open": 6,
  "inProgress": 3,
  "resolved": 4,
  "highPriority": 4
}
```

### HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Issue created |
| 204 | Issue deleted |
| 400 | Invalid request |
| 404 | Resource not found |
| 500 | Internal server error |

---

## Data Model

### Issue Schema

| Field | Type | Constraints |
|---|---|---|
| _id | ObjectId | Automatically generated |
| title | String | Required, 3-120 characters |
| description | String | Required, maximum 5000 characters |
| status | String | open, in_progress, resolved |
| priority | String | low, medium, high |
| resolutionNotes | String | Optional, maximum 2000 characters |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically maintained |

Default status: `open`

Default priority: `medium`

Default resolution notes: empty string.

Validation is implemented at both the request and
database schema levels.

---

## Application Screenshots

The following screenshots demonstrate the locally running
application using fictional development issue records.

### Dashboard

![Dashboard](docs/screenshots/01-dashboard.png)

### All Issues

![All Issues](docs/screenshots/02-all-issues.png)

### Create Issue

![Create Issue](docs/screenshots/03-create-issue.png)

### Issue Details

![Issue Details](docs/screenshots/04-issue-details.png)

### Edit Issue

![Edit Issue](docs/screenshots/05-edit-issue.png)

### Search and Filtering

![Filtered Issues](docs/screenshots/06-filtered-issues.png)

### Client-Side Validation

![Validation](docs/screenshots/07-validation.png)

### Responsive Mobile Interface

![Mobile View](docs/screenshots/08-mobile-view.png)

### Automated Backend Tests

![Backend Tests](docs/screenshots/09-backend-tests.png)

---

## Testing and Verification

### Automated Backend Testing

The backend uses the Node.js built-in test runner
and Supertest.

Run the test suite:

```bash
cd backend
npm test
```

Latest verified results:

| Metric | Result |
|---|---|
| Total tests | 17 |
| Passed | 17 |
| Failed | 0 |
| Skipped | 0 |

### Automated Test Coverage Areas

- API health endpoint.
- Unknown route handling.
- Mongoose schema validation.
- Default field values.
- Required field validation.
- Status and priority validation.
- String length constraints.
- Request body validation.
- Unknown field rejection.
- Partial update validation.
- Invalid ObjectId handling.
- Invalid query parameter handling.
- Missing issue handling.
- Generic internal server error responses.

These tests cover validation and selected API behaviour.
Live database CRUD was verified separately through manual
integration testing.

### Manual Integration Testing

The following workflows were independently tested:

| Workflow | Result |
|---|---|
| Create issue | Passed |
| Retrieve issue | Passed |
| Edit issue | Passed |
| Change status and priority | Passed |
| Save resolution notes | Passed |
| Persistence after browser refresh | Passed |
| Dashboard synchronization | Passed |
| Partial PATCH across two browser tabs | Passed |
| Cancel deletion | Passed |
| Delete issue | Passed |
| Deletion success notification | Passed |
| API search and combined filters | Passed |
| API pagination parameters | Passed |

### Frontend Quality Checks

```bash
cd frontend
npm run lint
npm run build
```

Both ESLint and the production build completed successfully.

---

## CodeZero AI Experience

CodeZero was used as an AI-assisted development and
repository review tool throughout the project.

Five documented activities were performed:

| Activity | Focus |
|---|---|
| 01 | Architecture and project planning |
| 02 | Backend foundation and MongoDB connectivity |
| 03 | Database schema and request validation |
| 04 | REST API and CRUD implementation |
| 05 | React frontend and integration review |

AI-generated recommendations were evaluated before
implementation and independently verified through
terminal commands, automated tests, and browser testing.

During Activity 05, CodeZero identified a critical routing
defect that successful lint and build checks had not detected.

The routes were corrected and the affected CRUD workflows
were independently tested.

Detailed prompts, decisions, verification steps, outcomes,
and limitations are documented in:

[CODE0_EXPERIENCE.md](CODE0_EXPERIENCE.md)

---

## Technical Challenges

### 1. MongoDB SRV Resolution Failure

The initial database connection encountered a DNS SRV
resolution error in the Node.js environment.

Resolution:

- Independently verified DNS records.
- Tested alternative DNS resolvers.
- Introduced optional process-level DNS configuration.
- Verified successful MongoDB connectivity.

### 2. Backend Port Conflict

The backend initially encountered an address-in-use error.

Resolution:

- Identified the process occupying the configured port.
- Stopped the conflicting process.
- Verified successful server startup.

### 3. PowerShell URL Interpolation

API requests containing query parameters initially failed
because PowerShell interpreted part of the URL as a
variable name.

Resolution:

Used explicit variable boundaries:

```powershell
Invoke-RestMethod "${base}?q=login"
```

### 4. Frontend Routing Defect

Create and detail routes initially rendered placeholder
components despite successful frontend builds.

Resolution:

- Connected the routes to their actual page components.
- Verified issue creation, editing, and deletion in the browser.

### 5. Partial Update Behaviour

Sending unchanged fields during editing could overwrite
unrelated modifications from another browser tab.

Resolution:

- Compared submitted values with the originally loaded issue.
- Sent only changed fields.
- Avoided empty PATCH requests.
- Verified the behaviour using two browser tabs.

---

## Security Practices

- Environment variables are excluded from version control.
- MongoDB credentials remain on the backend.
- Request fields are validated and allowlisted.
- ObjectIds are validated before database operations.
- Search input is escaped before regular expression matching.
- Internal server errors return generic client-facing messages.
- Dependencies and generated build files are excluded from Git.
- Backend server binds to the local loopback interface.

The application is a local demonstration MVP and should
not be exposed publicly without appropriate authentication,
authorization, and deployment security controls.

---

## Known Limitations

- Authentication and role-based authorization are not implemented.
- The current application is intended for local demonstration.
- Automated tests do not cover every live database operation.
- Multi-page browser pagination requires additional test records.
- Partial PATCH does not provide complete concurrent-edit protection.
- Some asynchronous navigation and debounce edge cases remain.
- Further accessibility and responsive testing would be beneficial.
- Production hosting has not been configured.

---

## Future Improvements

- User authentication and authorization.
- Issue assignment and ownership.
- Project-based issue organization.
- Comments and activity history.
- Optimistic concurrency control.
- Advanced dashboard analytics.
- Expanded automated integration and frontend tests.
- Production deployment and CI/CD pipelines.

---

## Demo

The application can be demonstrated locally by following
the installation and setup instructions.

Suggested demonstration workflow:

1. Open the dashboard and review issue statistics.
2. Browse existing issues.
3. Apply search and priority filters.
4. Create a new issue.
5. Update its status and resolution notes.
6. Verify the dashboard reflects the changes.
7. Demonstrate validation and deletion.
8. Review automated testing results.

**[Watch the DevTrack Project Demo] 
(https://drive.google.com/file/d/1CEaaSl20MbkyWvXC2H41FWnB19EZlYW7/view?usp=drive_link)**

---

## Developer

**Ansh Raj**

Software Developer Intern Technical Assessment

GitHub: [Anshraj381](https://github.com/Anshraj381)

---

DevTrack demonstrates full-stack MERN development,
RESTful API design, database integration, modular
architecture, automated testing, and independently
verified AI-assisted development.
