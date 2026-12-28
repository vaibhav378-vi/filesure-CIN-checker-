<<<<<<< HEAD
# FileSure – CIN/LLPIN Checker

A web-based CIN (Corporate Identification Number) and LLPIN (Limited Liability Partnership Identification Number) format validation tool that helps users validate multiple Indian company and LLP identification numbers in one place.

## 🚀 Overview

FileSure is designed to simplify the validation of CIN and LLPIN formats. Users can enter multiple identification numbers, one per line, and receive structured validation results with relevant details and error messages.

The application focuses on making bulk identifier validation simple, fast, and user-friendly.

## ✨ Features

- **Bulk Validation:** Validate multiple CINs and LLPINs at once.
- **Format Validation:** Check whether identifiers follow the expected format.
- **Detailed Error Messages:** Display specific validation errors for invalid inputs.
- **Entity Information:** Extract available information such as entity type, state code, incorporation year and company type.
- **Listing Status:** Identify the listing indicator encoded in a CIN.
- **Results Dashboard:** View validation results in an organized interface.
- **CSV Export:** Export validation results for further use.
- **Responsive Design:** Access the application across desktop and mobile screens.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- JavaScript

## 📁 Project Structure

```text
cin-checker/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   └── styles/
│   └── package.json
│
├── server/
│   ├── src/
│   └── package.json
│
├── docs/
├── ai-chats/
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone  https://github.com/vaibhav378-vi
cd cin-checker
```

### 2. Start the Backend

```bash
cd server
npm install
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🧪 Sample Input

Enter multiple identifiers, one per line:

```text
L17110MH1973PLC019786
AAA-1234
INVALID123
U17110UP2020PTC123456
```

Click the **Validate** button to view the results.

## 🔍 Validation Scope

The application checks the structural format of CIN and LLPIN identifiers and extracts information encoded in their characters where applicable.

**Important:** Format validation does not confirm whether a company or LLP is officially registered or currently active with the Ministry of Corporate Affairs (MCA). Live MCA verification is not claimed unless an authorized registration-data integration is implemented.

## 📚 Documentation

Additional project documentation is available in the `docs/` directory.

AI conversation records used during development are maintained in the `ai-chats/` directory.

## 🔮 Future Improvements

- Authorized MCA data integration for registration verification.
- Advanced bulk-processing capabilities.
- Improved validation reports.
- Additional export formats.
- Validation history and downloadable reports.

## 👨‍💻 Author

**Vaibhav Bansal**

GitHub: https://github.com/vaibhav378-vi

LinkedIn: https://www.linkedin.com/in/vaibhav-bansal-40384a362/

---

**FileSure – Simplifying CIN and LLPIN Format Validation.**
=======
# filesure-CIN-checker-
>>>>>>> 5859d0d260fb5d3f1501867aaa3d8ce47f9f177e
