# Testing and Debugging

Type: Reconstructed development conversation

User: How should I test the application?

Assistant: Test the health endpoint, validation endpoints, empty inputs, invalid formats and bulk input limits.

Check browser developer tools and backend logs when requests fail.

A 404 response indicates that the requested route was not found. The exact cause must be determined from the deployed route configuration and logs.

Do not mark tests as passed without actual test evidence.
