import { ShieldCheck, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <ShieldCheck size={19} />
          <strong>FileSure</strong>
          <span>Company identification checker</span>
        </div>
        <div className="footer-right">
          <a href="https://www.mca.gov.in/" target="_blank" rel="noreferrer">
            MCA website <ExternalLink size={13} />
          </a>
          <span>© {new Date().getFullYear()} FileSure CIN Checker</span>
        </div>
      </div>
      <p className="footer-disclaimer">
        This tool checks identifier formats. It does not verify live MCA registration,
        company status or stock-exchange listing.
      </p>
    </footer>
  );
}
