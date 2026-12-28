import { Search, LoaderCircle } from "lucide-react";

export default function ValidateButton({ onClick, loading, disabled }) {
  return (
    <button className="primary-button" onClick={onClick} disabled={disabled || loading}>
      {loading
        ? <><LoaderCircle className="spin" size={18} /> Validating...</>
        : <><Search size={18} /> Validate identifiers</>}
    </button>
  );
}
