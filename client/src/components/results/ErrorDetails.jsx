import { AlertCircle, Info } from "lucide-react";
import ResultDetails from "./ResultDetails";

export default function ErrorDetails({ item }) {
  return (
    <div className="error-detail-panel">
      <ResultDetails item={item} />
      {item.errors?.length > 0 && (
        <div className="error-list">
          <strong><AlertCircle size={15} /> Validation issues</strong>
          {item.errors.map((error, index) => <p key={index}>{index + 1}. {error}</p>)}
        </div>
      )}
      <div className="verification-note">
        <Info size={15} /> Format validation only. Official MCA registration has not been verified.
      </div>
    </div>
  );
}
