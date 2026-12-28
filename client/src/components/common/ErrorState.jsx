import { AlertTriangle } from "lucide-react";

export default function ErrorState({ message }) {
  return (
    <div className="error-state">
      <AlertTriangle size={19} />
      <div><strong>Something went wrong</strong><p>{message}</p></div>
    </div>
  );
}
