# CodeZero AI Development Experience

## Overview

This document records the actual use of the CodeZero VS Code
extension during the development of DevTrack.

Each activity will include:

- Development objective
- Prompt provided to CodeZero
- Assistance received
- Changes implemented
- Independent verification
- Final outcome

## Planned Activities

1. Application architecture and project planning
2. Backend API development
3. Database schema and validation
4. React component development
5. Testing, debugging and code review

## Activity Records

Activities will be documented after completion.
## Activity 01 — Application Architecture and Planning

### Objective
Design a maintainable MERN architecture for DevTrack and establish a clear implementation roadmap.

### CodeZero Assistance
CodeZero reviewed the existing repository and recommended a layered architecture, MongoDB schema, REST API endpoints, frontend components, implementation sequence and testing strategy.

### Development Decisions
- Selected React with Vite and Express with Mongoose.
- Retained the existing frontend and backend folder names.
- Selected native fetch for API communication.
- Added a health-check endpoint for backend verification.
- Deferred authentication to keep the local MVP manageable.

### Independent Verification
- [ ] Confirm the proposed technology stack satisfies the assessment requirements.
- [ ] Map every planned feature to the proposed schema and API endpoints.
- [ ] Verify that environment variables are excluded from Git.
- [ ] Review the responsibilities of each architectural layer.

### Outcome
An architecture and implementation roadmap was proposed and reviewed. Implementation and runtime testing are pending.

### Tool Configuration
- Extension: CodeZero
- Provider: Codex
- Model: GPT-6.2 Sol

## Activity 02 — Backend Foundation and Database Integration

### Objective

Implement a maintainable Express backend, establish MongoDB Atlas connectivity, configure environment variables, and introduce automated API testing.

### How CodeZero Assisted

- Reviewed the existing repository and backend package configuration.
- Proposed a modular backend architecture separating Express application logic, database connectivity, and server initialization.
- Suggested health-check and unknown-route endpoints.
- Proposed safe error handling to prevent credential exposure.
- Generated a testing approach using Supertest and Node.js's built-in test runner.
- Recommended an optional environment-based DNS configuration.

### Independent Verification and Problem Solving

I reviewed and implemented the proposed code manually.

During implementation, I encountered two technical problems:

**Problem 1: MongoDB DNS resolution failure**

- Error encountered: `querySrv ECONNREFUSED`.
- Investigated DNS resolution using PowerShell and Node.js.
- Updated the MongoDB Atlas IP access list.
- Implemented an optional DNS configuration using the `DEVTRACK_DNS_SERVERS` environment variable.
- Successfully established a MongoDB connection without hardcoding DNS addresses into the application.

**Problem 2: Port conflict**

- Express could not start because port 5000 was already occupied.
- Used Windows process and network diagnostic commands to identify the Node.js process.
- Stopped the conflicting process and successfully restarted the backend.

### Testing Results

| Test | Result |
|---|---|
| MongoDB Atlas connectivity | Passed |
| Health endpoint automated test | Passed |
| Unknown-route automated test | Passed |
| Express server startup | Passed |
| Git environment-file exclusion | Passed |
| Git dependency-folder exclusion | Passed |

Automated test summary: 2 tests passed, 0 failed.

### Learning Outcomes

- Express middleware and REST API fundamentals.
- Asynchronous JavaScript using async and await.
- Separation of application logic and server initialization.
- MongoDB Atlas integration using Mongoose.
- DNS troubleshooting and environment-based configuration.
- Automated HTTP testing using Supertest.
- Port conflict diagnosis and resolution.
- Secure handling of environment variables.

### Outcome

Successfully implemented the backend foundation for DevTrack. The application connected to MongoDB Atlas, started its HTTP server, and passed both automated API tests.

CodeZero provided implementation guidance, while I reviewed the recommendations, implemented the code, diagnosed runtime problems, and independently verified the results.

## Activity 03 — Database Modeling and Request Validation

### Objective

Design a structured Mongoose Issue model and implement reusable request validation for creating and updating issues.

### How CodeZero Assisted

- Reviewed the existing backend architecture and testing configuration.
- Proposed the Mongoose Issue schema with required fields, default values, enum restrictions, and automatic timestamps.
- Recommended sharing field definitions between the model and request validation layer to reduce duplication.
- Proposed separate validation functions for issue creation and partial updates.
- Generated database-independent model and request validation tests.
- Explained the differences between MongoDB collections, Mongoose schemas, models, and documents.

### Independent Verification

I reviewed the proposed implementation and manually integrated it into the existing backend.

I verified that:

- Required fields cannot be omitted.
- Incorrect data types are rejected before Mongoose performs type casting.
- Unknown fields are rejected.
- Status and priority values follow the defined enums.
- String lengths follow the specified constraints.
- Partial updates preserve omitted fields.
- Empty update requests are rejected.
- Model and validation tests run without requiring a live database connection.

### Testing Results

| Test Category | Passed | Failed |
|---|---:|---:|
| Existing health API tests | 2 | 0 |
| Mongoose model tests | 5 | 0 |
| Request validation tests | 7 | 0 |
| Total | 14 | 0 |

Test execution command: `npm test`

Total execution time: approximately 1.29 seconds.

### Learning Outcomes

- MongoDB document modeling using Mongoose.
- Schema-level and request-level validation.
- Reusable JavaScript functions.
- Data type checking and input sanitization through whitespace trimming.
- Partial update handling.
- Automated unit testing using Node.js.
- Maintaining consistent validation rules across application layers.

### Outcome

Successfully implemented the Issue model and request validation layer without introducing additional dependencies.

All 14 automated tests passed with zero failures. CodeZero provided implementation guidance, while I reviewed, integrated, and independently executed the tests.

Database persistence and timestamp behavior will be verified during CRUD integration.

## Activity 04 — REST API Development and CRUD Testing

### Objective

Implement a functional REST API for managing developer issues, including CRUD operations, search, filtering, sorting, pagination, dashboard statistics, and centralized error handling.

### How CodeZero Assisted

- Reviewed the existing backend architecture and validation functions.
- Proposed six REST API endpoints.
- Generated modular Express controllers and routes.
- Recommended MongoDB ObjectId validation.
- Proposed literal, case-insensitive search with escaped regular expression characters.
- Implemented pagination and sorting logic.
- Proposed MongoDB aggregation for dashboard statistics.
- Recommended centralized error handling.
- Proposed automated API tests and isolated database integration testing.

### Independent Verification and Modifications

I reviewed and manually integrated the proposed implementation.

Since the development environment uses MongoDB Atlas instead of a local MongoDB instance, I adapted the testing strategy to use database-independent API tests with mocked Mongoose operations and separate manual database testing.

During verification, I resolved the following issues:

- Corrected PowerShell variable interpolation when constructing URLs with query parameters.
- Identified an incomplete automated test file and replaced it with the complete implementation.
- Verified that unknown query parameters are rejected.
- Confirmed that partial updates preserve omitted fields and automatically update timestamps.

### Manual API Testing

| Functionality | Result |
|---|---|
| Create issue | Passed |
| Retrieve issue | Passed |
| Update issue | Passed |
| Delete issue | Passed |
| Search | Passed |
| Status and priority filtering | Passed |
| Pagination parameters | Passed |
| Newest sorting | Passed |
| Dashboard statistics | Passed |
| Automatic timestamps | Passed |
| Missing issue handling | Passed |

Manual testing was performed using PowerShell against the running Express server connected to MongoDB Atlas.

### Automated Testing

| Test Category | Passed | Failed |
|---|---:|---:|
| Health API tests | 2 | 0 |
| Mongoose model tests | 5 | 0 |
| Request validation tests | 7 | 0 |
| Issue API tests | 3 | 0 |
| Total | 17 | 0 |

Test command: `npm test`

### Learning Outcomes

- REST API architecture and HTTP methods.
- Express routing and controllers.
- Asynchronous error handling.
- MongoDB CRUD operations.
- MongoDB aggregation pipelines.
- Search, filtering, sorting, and pagination.
- Automated API testing with Supertest.
- Mocking database operations.
- Manual API testing using PowerShell.

### Limitations

Database-backed CRUD operations were verified manually. Automated tests use database-independent validation and mocked database operations. A fully automated database integration suite remains a future improvement.

### Outcome

Successfully implemented and verified the DevTrack backend. All six REST API endpoints are functional, and the backend is ready for React frontend integration.

## Activity 05 — React Frontend and Full-Stack Integration Review

### Objective

Review the React frontend, identify functional defects, verify integration with the Express REST API, and improve application reliability and maintainability.

### How CodeZero Assisted

CodeZero performed a static repository review at commit `8ad007d`, examining frontend components, routing, API services, validation utilities, styling, and backend API contracts.

The review identified:

- Create Issue and Issue Details routes rendering placeholder components.
- PATCH requests unnecessarily sending unchanged fields.
- Missing form and issue details styling.
- Edit cancellation remaining available during submission.
- Missing deletion success notifications.
- Potential stale search results and late navigation during asynchronous requests.
- Accessibility improvements and unused development dependencies.

### Evaluation and Implementation

I evaluated the recommendations against the existing application and prioritized functional correctness.

The following changes were implemented:

- Connected CreateIssuePage and IssueDetailsPage to their correct routes.
- Updated PATCH requests to send only modified fields.
- Handled unchanged forms without sending empty PATCH requests.
- Integrated edit cancellation into the reusable IssueForm component.
- Added responsive form styling, validation messages, action buttons, and issue details styling.
- Added deletion success notifications to the issue listing page.

The existing modular architecture and centralized API service were retained instead of rewriting the frontend.

### Independent Verification

I independently verified the changes using browser testing and terminal commands.

- Created an issue and verified navigation to its details page.
- Edited issue status, priority, and resolution notes.
- Verified persistence after refreshing the browser.
- Confirmed dashboard statistics updated after resolving an issue.
- Tested partial PATCH behaviour using two browser tabs.
- Verified deletion cancellation and successful deletion.
- Confirmed the deletion success notification.
- Ran frontend ESLint successfully.
- Generated a successful production build.
- Ran all 17 backend automated tests successfully, with zero failures and zero skipped tests.

### Outcome

The review helped identify a critical routing defect that successful lint and build checks had not detected.

The selected improvements resulted in a functional browser-based CRUD workflow, better update behaviour, consistent styling, and clearer user feedback.

### Remaining Limitations

Partial PATCH reduces unintended overwrites of unrelated fields but does not provide complete concurrent-edit conflict protection.

Potential stale results during debouncing, late navigation during pending requests, and additional accessibility improvements remain opportunities for further refinement.

CodeZero performed a read-only review. Implementation decisions and independent verification were performed separately.