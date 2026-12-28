import { ShieldCheck, Layers3, Database, SearchCheck, ExternalLink } from "lucide-react";

export default function About() {
  return (
    <div className="about-page">
      <div className="hero-eyebrow"><span></span> ABOUT THE TOOL</div>
      <h1>Making company identifiers<br /><span>easier to understand.</span></h1>
      <p className="about-intro">
        FileSure CIN Checker is a format-validation utility designed to help
        users understand the structure of Indian company and LLP identifiers.
      </p>

      <div className="about-grid">
        <article className="about-card">
          <div className="about-card-icon"><ShieldCheck /></div>
          <h3>Format validation</h3>
          <p>Check the supported CIN and LLPIN structure and identify formatting issues.</p>
        </article>
        <article className="about-card">
          <div className="about-card-icon"><Layers3 /></div>
          <h3>Bulk processing</h3>
          <p>Process multiple identifiers in one request and review individual results.</p>
        </article>
        <article className="about-card">
          <div className="about-card-icon"><SearchCheck /></div>
          <h3>Readable results</h3>
          <p>Understand available state, year, company-code and identifier information.</p>
        </article>
        <article className="about-card">
          <div className="about-card-icon"><Database /></div>
          <h3>Transparent limitations</h3>
          <p>Distinguish format checks from live government registration verification.</p>
        </article>
      </div>

      <div className="about-notice">
        <strong>Important verification notice</strong>
        <p>This application does not currently connect to the MCA database. A valid format does not confirm that an entity is registered, active or listed.</p>
        <a href="https://www.mca.gov.in/" target="_blank" rel="noreferrer">
          Official Ministry of Corporate Affairs website <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
