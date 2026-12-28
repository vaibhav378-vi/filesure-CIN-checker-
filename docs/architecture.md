# System Architecture

## 1. Project Overview

FileSure CIN Checker is a web application designed
to validate and decode Indian CIN and LLPIN identifiers.

Technology stack:

- React.js
- Node.js
- Express.js
- JavaScript
- CSS

MongoDB is not required for the current stateless
validation workflow.

## 2. High-Level Architecture

User
  |
  v
React Frontend
  |
  v
API Service
  |
  v
Express.js Backend
  |
  v
API Routes
  |
  v
Validator Controller
  |
  +----------------------+
  |                      |
  v                      v
CIN Service          LLPIN Service
  |                      |
  v                      v
CIN Validator        LLPIN Validator
  |                      |
  +----------+-----------+
             |
             v
       Decoding Service
             |
             v
       JSON Response
             |
             v
       React Results UI

## 3. Frontend Structure

The client directory contains:

- components: Reusable interface elements
- pages: Application pages
- services: API communication
- hooks: Reusable React logic
- utils: Formatting and export utilities
- styles: Global and responsive styles

## 4. Backend Structure

The server directory contains:

| Directory | Responsibility |
|-----------|----------------|
| config | Configuration |
| controllers | Request handling |
| routes | API endpoints |
| services | Business logic |
| validators | Identifier validation |
| data | State and company-code mappings |
| middleware | Security and error handling |
| utils | Shared helper functions |
| tests | Automated tests |

## 5. API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/health | Health check |
| POST | /api/validate | Batch validation |
| POST | /api/validate/cin | Single CIN validation |
| POST | /api/validate/llpin | Single LLPIN validation |

## 6. Request Lifecycle

1. User enters identifiers.
2. Frontend sends a POST request.
3. Express receives the request.
4. Controller processes input.
5. Service identifies the correct validator.
6. Validator checks the identifier structure.
7. Decoder extracts available information.
8. Controller sends JSON response.
9. Frontend renders the results.

## 7. Error Handling

The backend handles:

- Empty input
- Invalid identifier format
- Unsupported input type
- Excessive batch size
- Unknown API routes
- Internal server errors
- Rate-limit violations

## 8. Testing Strategy

Automated tests cover:

- Valid CIN
- Incorrect CIN length
- Invalid state code
- Future incorporation year
- Valid LLPIN
- Invalid LLPIN
- Input normalization
- Multiple input entries

## 9. Deployment Architecture

Frontend:
Vercel

Backend:
Render

The deployed frontend communicates with the deployed
backend through an HTTPS API URL.

Environment variables are used for configuration.

## 10. Future Improvements

- Official MCA data integration
- Complete NIC industry-code catalogue
- More historical CIN code support
- LLP master-data verification
- CSV export
- Detailed result filtering
- Improved test coverage
