# CIN Format Documentation

## 1. What is CIN?

CIN stands for Corporate Identity Number.

It is a unique 21-character alphanumeric identification
number assigned to companies registered in India.

CIN helps identify a company's:

- Listing indicator
- Industry classification code
- State or Union Territory
- Year of incorporation
- Company type
- ROC registration number

## 2. CIN Structure

A standard CIN follows this structure:

[ L/U ][ 5 DIGITS ][ 2 LETTERS ][ 4 DIGITS ][ 3 LETTERS ][ 6 DIGITS ]

Total length: 21 characters.

| Position | Length | Description |
|----------|--------|-------------|
| 1 | 1 | Listing indicator |
| 2-6 | 5 | Industry / NIC code |
| 7-8 | 2 | State code |
| 9-12 | 4 | Incorporation year |
| 13-15 | 3 | Company type code |
| 16-21 | 6 | ROC registration number |

## 3. Example

Example CIN:

L17110MH1973PLC019786

Breakdown:

| Segment | Value | Meaning |
|---------|-------|---------|
| Listing | L | Listed indicator |
| Industry | 17110 | Industry code |
| State | MH | Maharashtra |
| Year | 1973 | Incorporation year |
| Type | PLC | Public limited Indian non-government company |
| Registration | 019786 | ROC registration number |

This example illustrates the format. It does not
independently establish a company's current MCA record.

## 4. Listing Indicator

| Code | Meaning |
|------|---------|
| L | Listed indicator |
| U | Unlisted indicator |

The indicator is decoded from the first CIN character.
It is not a live stock-exchange listing check.

## 5. State Codes

The project maintains a state-code lookup in:

server/data/stateCodes.js

Some examples:

| Code | State / UT |
|------|------------|
| MH | Maharashtra |
| DL | Delhi |
| UP | Uttar Pradesh |
| KA | Karnataka |
| TN | Tamil Nadu |
| GJ | Gujarat |
| RJ | Rajasthan |
| WB | West Bengal |
| PB | Punjab |
| HR | Haryana |

The application uses its configured lookup table.
Historical and current MCA code variations may require
additional verification.

## 6. Company Type Codes

The project currently includes these mappings:

| Code | Description |
|------|-------------|
| PLC | Public Limited Indian Non-Government Company |
| PTC | Private Limited Indian Non-Government Company |
| OPC | One Person Company |
| GOI | Union Government Company |
| SGC | State Government Company |
| FLC | Public Limited Foreign Company |
| FTC | Private Limited Foreign Company |
| NPL | Section 8 / Non-Profit Company |
| ULL | Unlimited Liability Public Company |
| ULT | Unlimited Liability Private Company |
| GAP | Guarantee and Association Public Company |
| GAT | Guarantee and Association Private Company |

These are configured application mappings, not a
complete authoritative catalogue of all historical
company classifications.

## 7. Important Limitations

- A correctly structured CIN is not proof of registration.
- Industry-code format does not verify its actual NIC meaning.
- Listing indicator does not confirm current exchange status.
- Company status must be checked against MCA records.
- Historical codes may need additional support.

## 8. Official Reference

MCA Data and Metadata:
https://www.mcacdm.nic.in/docs/metadata.pdf

Government CIN format reference:
https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf
