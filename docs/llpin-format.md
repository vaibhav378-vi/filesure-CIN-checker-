# LLPIN Format Documentation

## 1. What is LLPIN?

LLPIN stands for Limited Liability Partnership
Identification Number.

It identifies a Limited Liability Partnership (LLP)
registered under the Limited Liability Partnership Act.

An LLP has an LLPIN instead of a company CIN.

## 2. Project-Supported Format

For this assignment, the application supports:

AAA-1234

Structure:

[ 3 UPPERCASE LETTERS ] - [ 4 DIGITS ]

| Segment | Length | Description |
|---------|--------|-------------|
| First part | 3 | Alphabetic characters |
| Second part | 4 | Numeric characters |

The hyphen is optional in application input.

Accepted examples:

- AAA-1234
- AAA1234
- AAB-5678

Rejected examples:

- AA-1234
- AAA-123
- AAA-12AB
- 123-ABCD

## 3. Validation Logic

The application uses this regular expression:

^[A-Z]{3}-?\d{4}$

Explanation:

- ^ means start of input.
- [A-Z]{3} means exactly three uppercase letters.
- -? means an optional hyphen.
- \d{4} means exactly four digits.
- $ means end of input.

Input is converted to uppercase before validation.

## 4. Normalization

Both of these inputs are accepted:

AAA-1234
AAA1234

The application normalizes both to:

AAA-1234

## 5. Information Available

An LLPIN is treated as an LLP identifier.

The project does not infer the following information
from the LLPIN:

- State of registration
- Incorporation year
- Listing status
- Company type

These details require official LLP master data.

## 6. Important Limitations

A format-valid LLPIN does not prove that an LLP:

- Is currently registered
- Is active
- Has not been struck off
- Has valid current filings

Official record verification requires MCA data.

## 7. Reference

Ministry of Corporate Affairs:
https://www.mca.gov.in/
