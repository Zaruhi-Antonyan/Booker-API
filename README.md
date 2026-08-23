Automated API test suite for the Restful-Booker hotel booking API, built with Playwright's API testing module and TypeScript. Covers authentication, booking creation, retrieval, updates, and deletion.
Tech Stack
Language: TypeScript
Framework: Playwright Test (API testing / `request` context)
What's Covered
Auth — obtaining and reusing an auth token for protected requests
POST /booking — creating a new booking, verifying returned booking ID and payload
GET /booking/{id} — fetching a booking and validating response fields
PUT /booking/{id} — full update of a booking, verifying changes persist
PATCH /booking/{id} — partial update of a booking
DELETE /booking/{id} — deleting a booking, verifying it's removed (403 without auth, 201 with auth)
Negative cases: unauthorized requests, invalid booking IDs, malformed payloads
Project Structure
```
Booker-API/
├── tests/          # Test specs grouped by endpoint/action
├── utils/          # Auth helper, request wrappers, test data generators
├── playwright.config.ts
└── package.json
```
How to Run
```bash
# install dependencies
npm install

# run the full suite
npx playwright test

# run a single spec
npx playwright test tests/booking-create.spec.ts

# view the HTML report after a run
npx playwright show-report
```
Test Report
Playwright's built-in HTML report (`npx playwright show-report`) shows pass/fail status and request/response details for each test, including auth token flow.
Next Steps
Add a data-driven suite for booking creation with varied date ranges and guest details
Add contract/schema validation for all response bodies
Integrate with GitHub Actions for CI on every push
