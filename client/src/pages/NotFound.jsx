import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found">
      <SearchX size={48} />
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist or may have moved.</p>
      <Link className="primary-button link-button" to="/">Back to CIN Checker</Link>
    </div>
  );
}
