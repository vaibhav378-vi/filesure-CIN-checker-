# API Integration

Type: Reconstructed development conversation

User: How will frontend connect to backend?

Assistant: Axios is configured in client/src/services/api.js.

The API base URL is controlled through VITE_API_URL.

The bulk validation service sends:

POST /api/validate

Request body:

{
  "input": "COMPANY IDENTIFIERS"
}

The backend processes the input and returns structured JSON results.
