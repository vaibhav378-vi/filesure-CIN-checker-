# CIN Validation

Type: Reconstructed development conversation

User: How will CIN validation work?

Assistant: CIN validation checks the input format and its expected character structure.

The CIN service calls validateCIN and decodeCIN.

The decoder can extract format-related information such as company type and state code where supported.

A format-only result must not be presented as proof of company registration or active status.
