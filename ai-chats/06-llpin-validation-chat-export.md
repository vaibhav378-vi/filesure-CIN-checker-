# LLPIN Validation

Type: Reconstructed development conversation

User: How will LLPIN validation work?

Assistant: LLPIN validation is implemented separately from CIN validation.

The LLPIN service calls validateLLPIN and decodeLLPIN.

The application checks the expected LLPIN format and provides a format validation result.

LLPIN format alone does not verify legal registration status.
