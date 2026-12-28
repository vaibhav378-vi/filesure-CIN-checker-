import { useMemo } from "react";
import { Download, Search, Filter } from "lucide-react";
import ResultRow from "./ResultRow";

export default function ResultTable({ results, filter, setFilter, search, setSearch, onExport }) {
  const filtered = useMemo(() => {
    return results.filter(item => {
      const matchesFilter =
        filter === "all" ||
        (filter === "valid" && item.valid) ||
        (filter === "invalid" && !item.valid);

      const matchesSearch = item.input.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [results, filter, search]);

  return (
    <section className="results-card">
      <div className="results-heading">
        <div>
          <h2>Validation results</h2>
          <p>{filtered.length} records displayed</p>
        </div>
        <button className="export-button" onClick={onExport}>
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="table-toolbar">
        <div className="table-search">
          <Search size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search identifier..." />
        </div>
        <div className="filter-control">
          <Filter size={15} />
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All results</option>
            <option value="valid">Valid only</option>
            <option value="invalid">Invalid only</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="table-empty">No matching records found.</div>
      ) : (
        <div className="table-scroll">
          <table className="results-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Identifier</th>
                <th>Entity</th>
                <th>Status</th>
                <th>State</th>
                <th>Year</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, index) => (
                <ResultRow key={`${item.input}-${index}`} item={item} index={index} />
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="table-footnote">Results indicate structural format validation, not official registration verification.</div>
    </section>
  );
}
