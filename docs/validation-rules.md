# Validation Rules

## 1. Overview

The CIN Checker accepts multiple identifiers,
one per line.

It supports:

- Corporate Identity Number (CIN)
- Limited Liability Partnership Identification Number (LLPIN)

## 2. Input Processing

The backend performs these operations:

1. Read input from the API request.
2. Split multiline input into individual entries.
3. Remove unnecessary whitespace.
4. Remove empty lines.
5. Convert identifiers to uppercase.
6. Identify CIN or LLPIN format.
7. Run the appropriate validator.
8. Return structured results.

Implementation:

server/utils/inputSanitizer.js

## 3. CIN Validation

A CIN must contain exactly 21 characters.

The backend checks:

| Field | Rule |
|-------|------|
| Length | Exactly 21 characters |
| First character | L or U |
| Industry code | Five digits |
| State code | Must exist in configured state lookup |
| Year | Four digits, 1850 through current year |
| Company type | Three uppercase letters |
| Registration number | Six digits |

Implementation:

server/validators/cinValidator.js

## 4. LLPIN Validation

The supported format is:

AAA-1234

Validation expression:

^[A-Z]{3}-?\d{4}$

Implementation:

server/validators/llpinValidator.js

## 5. Error Handling

The application returns descriptive errors.

Examples:

| Error | Explanation |
|-------|-------------|
| Input is empty | No identifier was supplied |
| CIN must contain exactly 21 characters | Incorrect CIN length |
| The first CIN character must be L or U | Invalid listing indicator |
| The state code is not recognized | Unknown state code |
| The incorporation year is invalid | Year is outside the supported range |
| LLPIN format is invalid | Incorrect LLPIN structure |

## 6. Batch Validation

The application supports up to 1,000 entries per request.

Each identifier is processed separately.

The response includes:

- Total entries
- Valid entries
- Invalid entries
- Individual validation results

## 7. API Request

Endpoint:

POST /api/validate

Example request:

{
  "input": "L17110MH1973PLC019786\nAAA-1234"
}

## 8. Validation Response

Example response:

{
  "success": true,
  "message": "Validation completed.",
  "data": {
    "summary": {
      "total": 2,
      "valid": 2,
      "invalid": 0
    },
    "results": []
  }
}

The results array contains individual decoded records.

## 9. API Safety

The backend includes:

- Request body size limit
- Rate limiting
- CORS configuration
- Helmet security headers
- Centralized error handling

## 10. Verification Boundary

Format validation and official registration verification
are different operations.

This project currently performs format validation
and decoding only.

It does not connect to an official MCA verification API.
