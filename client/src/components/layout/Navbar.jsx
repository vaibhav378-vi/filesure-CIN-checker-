import { Link, NavLink } from "react-router-dom";
import { ShieldCheck, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-icon"><ShieldCheck size={23} /></span>
          <span>File<span className="brand-blue">Sure</span></span>
        </Link>

        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          <NavLink to="/" end onClick={() => setOpen(false)}>CIN Checker</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
        </nav>

        <div className="nav-right">
          <span className="nav-status"><span className="online-dot"></span> Free tool</span>
          <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
