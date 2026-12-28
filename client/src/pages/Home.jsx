import { useState } from "react";
import {
  ShieldCheck, Zap, FileCheck2, Building2,
  ArrowRight, Info, ClipboardCheck
} from "lucide-react";

import CINInput from "../components/checker/CINInput";
import ValidateButton from "../components/checker/ValidateButton";
import InputActions from "../components/checker/InputActions";
import SummaryCards from "../components/results/SummaryCards";
import ResultTable from "../components/results/ResultTable";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import ConfirmDialog from "../components/common/ConfirmDialog";
import { useValidator } from "../hooks/useValidator";
import { exportCSV } from "../utils/exportCSV";

export default function Home() {
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);

  const { loading, results, summary, error, validate, reset } = useValidator();

  async function handlePaste() {
    try {
      const text = await navigator.clipboard.readText();
      setInput(previous => previous ? `${previous}\n${text}` : text);
    } catch {
      alert("Clipboard access is unavailable. Please paste using Ctrl + V.");
    }
  }

  function handleClear() {
    setInput("");
    setFilter("all");
    setSearch("");
    reset();
    setConfirmClear(false);
  }

  async function handleValidate() {
    setSearch("");
    setFilter("all");
    await validate(input);
  }

  return (
    <>
      <section className="hero-section">
        <div className="hero-eyebrow"><span></span> COMPANY DATA TOOLS</div>
        <h1>Know your company.<br /><span>Verify its identity.</span></h1>
        <p className="hero-description">
          Validate and decode Indian Corporate Identity Numbers and LLPINs.
          Get structured insights from multiple identifiers in seconds.
        </p>
        <div className="hero-features">
          <span><ShieldCheck size={16} /> Format validation</span>
          <span><Zap size={16} /> Bulk processing</span>
          <span><FileCheck2 size={16} /> Detailed results</span>
        </div>
      </section>

      <section className="checker-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">IDENTIFIER VALIDATOR</span>
            <h2>Check your identifiers</h2>
            <p>Paste multiple entries and validate them together.</p>
          </div>
          <div className="secure-label"><ShieldCheck size={16} /> Simple & secure</div>
        </div>

        <CINInput value={input} onChange={setInput} disabled={loading} />

        <div className="input-bottom">
          <InputActions
            onPaste={handlePaste}
            onClear={() => setConfirmClear(true)}
            disabled={loading}
          />
          <ValidateButton
            onClick={handleValidate}
            loading={loading}
            disabled={!input.trim()}
          />
        </div>

        {error && <ErrorState message={error} />}

        <div className="format-hint">
          <Info size={15} />
          <span>Example CIN: <code>L17110MH1973PLC019786</code> &nbsp; Example LLPIN: <code>AAA-1234</code></span>
        </div>
      </section>

      {loading && <Loader />}

      {!loading && results.length === 0 && !error && <EmptyState />}

      {results.length > 0 && !loading && (
        <section className="results-section">
          <div className="section-heading result-title">
            <div>
              <span className="section-kicker">ANALYSIS OVERVIEW</span>
              <h2>Your validation report</h2>
              <p>Review the format checks and decoded identifier information.</p>
            </div>
            <span className="report-ready"><ClipboardCheck size={15} /> Report ready</span>
          </div>

          <SummaryCards summary={summary} />

          <ResultTable
            results={results}
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            onExport={() => exportCSV(results)}
          />
        </section>
      )}

      <section className="bottom-info">
        <div className="info-icon"><Building2 size={21} /></div>
        <div>
          <strong>Need official company information?</strong>
          <p>This tool checks identifier structure. For registration records, company status and filings, consult the official MCA portal.</p>
        </div>
        <a href="https://www.mca.gov.in/" target="_blank" rel="noreferrer">
          Visit MCA <ArrowRight size={15} />
        </a>
      </section>

      <ConfirmDialog
        open={confirmClear}
        onConfirm={handleClear}
        onCancel={() => setConfirmClear(false)}
      />
    </>
  );
}
