import { LoaderCircle } from "lucide-react";

export default function Loader() {
  return (
    <div className="loader-state">
      <LoaderCircle className="spin" size={28} />
      <strong>Checking identifiers...</strong>
      <span>Processing your entries</span>
    </div>
  );
}
