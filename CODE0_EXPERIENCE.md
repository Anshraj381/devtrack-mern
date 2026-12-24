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