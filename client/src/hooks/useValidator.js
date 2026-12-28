import { useState } from "react";
import { validateIdentifiers } from "../services/validatorService";

export function useValidator() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [summary, setSummary] = useState({ total: 0, valid: 0, invalid: 0 });
  const [error, setError] = useState("");

  async function validate(input) {
    if (!input.trim()) {
      setError("Please enter at least one CIN or LLPIN.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await validateIdentifiers(input);

      if (!response.success) {
        throw new Error(response.message || "Validation failed.");
      }

      setResults(response.data.results || []);
      setSummary(response.data.summary || { total: 0, valid: 0, invalid: 0 });
    } catch (err) {
      const message = err.response?.data?.message ||
        err.message ||
        "Unable to connect to the validation server.";

      setError(message);
      setResults([]);
      setSummary({ total: 0, valid: 0, invalid: 0 });
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResults([]);
    setSummary({ total: 0, valid: 0, invalid: 0 });
    setError("");
    setLoading(false);
  }

  return { loading, results, summary, error, validate, reset };
}
