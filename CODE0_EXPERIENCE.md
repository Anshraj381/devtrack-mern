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