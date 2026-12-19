import React, { useState } from "react";
import { apiFetch } from "../api";

function History({ onViewVisitor }) {
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    name: "",
    company: "",
    person: "",
    status: "All"
  });

  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = async (e) => {
    if (e) e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSearched(true);

      const params = new URLSearchParams();
      if (filters.from) params.append("from", filters.from);
      if (filters.to) params.append("to", filters.to);
      if (filters.name) params.append("name", filters.name);
      if (filters.company) params.append("company", filters.company);
      if (filters.person) params.append("person", filters.person);
      if (filters.status !== "All") params.append("status", filters.status);

      const response = await apiFetch(`/api/visitors/history/search?${params.toString()}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Search failed");
      }

      setVisitors(data.visitors || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFilters({
      from: "",
      to: "",
      name: "",
      company: "",
      person: "",
      status: "All"
    });
    setVisitors([]);
    setSearched(false);
    setError("");
  };

  // --- Inline SVGs ---
  const searchIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );

  const resetIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );

  const filterIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );

  const eyeIcon = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  const emptySearchIcon = (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-body-secondary opacity-50">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );

  return (
    <div className="w-100">
      {/* Compact Search & Filter Card */}
      <form onSubmit={handleSearch} className="card bg-body border shadow-sm rounded-4 mb-4 w-100">
        <div className="card-header bg-body border-bottom py-2.5 px-3 px-md-4 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2 text-body fw-semibold" style={{ fontSize: "0.88rem" }}>
            <span className="text-primary d-flex">{filterIcon}</span>
            <span>Search & Filter Parameters</span>
          </div>
          {searched && !loading && (
            <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 fw-medium" style={{ fontSize: "0.75rem" }}>
              {visitors.length} result{visitors.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        <div className="card-body p-3 p-md-4">
          <div className="row g-3">
            {/* From Date */}
            <div className="col-12 col-sm-6 col-md-4 col-lg-2">
              <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                From Date
              </label>
              <input
                type="date"
                name="from"
                value={filters.from}
                onChange={handleChange}
                className="form-control form-control-sm bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                style={{ fontSize: "0.84rem" }}
              />
            </div>

            {/* To Date */}
            <div className="col-12 col-sm-6 col-md-4 col-lg-2">
              <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                To Date
              </label>
              <input
                type="date"
                name="to"
                value={filters.to}
                onChange={handleChange}
                className="form-control form-control-sm bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                style={{ fontSize: "0.84rem" }}
              />
            </div>

            {/* Visitor Name */}
            <div className="col-12 col-sm-6 col-md-4 col-lg-2">
              <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Visitor Name
              </label>
              <input
                type="text"
                name="name"
                value={filters.name}
                onChange={handleChange}
                className="form-control form-control-sm bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                placeholder="Search name"
                style={{ fontSize: "0.84rem" }}
              />
            </div>

            {/* Company */}
            <div className="col-12 col-sm-6 col-md-4 col-lg-2">
              <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Company
              </label>
              <input
                type="text"
                name="company"
                value={filters.company}
                onChange={handleChange}
                className="form-control form-control-sm bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                placeholder="Search company"
                style={{ fontSize: "0.84rem" }}
              />
            </div>

            {/* Person to Meet */}
            <div className="col-12 col-sm-6 col-md-4 col-lg-2">
              <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Host
              </label>
              <input
                type="text"
                name="person"
                value={filters.person}
                onChange={handleChange}
                className="form-control form-control-sm bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                placeholder="Employee name"
                style={{ fontSize: "0.84rem" }}
              />
            </div>

            {/* Status */}
            <div className="col-12 col-sm-6 col-md-4 col-lg-2">
              <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Status
              </label>
              <select
                name="status"
                value={filters.status}
                onChange={handleChange}
                className="form-select form-select-sm bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                style={{ fontSize: "0.84rem" }}
              >
                <option value="All">All Statuses</option>
                <option value="Inside">Inside</option>
                <option value="Checked Out">Checked Out</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-flex flex-wrap align-items-center justify-content-end gap-2 mt-3 pt-3 border-top">
            <button
              type="button"
              className="btn btn-sm bg-body-tertiary text-body d-flex align-items-center gap-2 border px-3 py-2 rounded-3 fw-medium"
              onClick={handleReset}
              style={{ fontSize: "0.82rem" }}
            >
              {resetIcon}
              <span>Reset</span>
            </button>

            <button
              type="submit"
              className="btn btn-sm btn-primary d-flex align-items-center gap-2 shadow-sm px-4 py-2 rounded-3 fw-medium"
              disabled={loading}
              style={{ fontSize: "0.82rem" }}
            >
              {loading ? (
                <span className="spinner-border spinner-border-sm" />
              ) : (
                searchIcon
              )}
              <span>{loading ? "Searching..." : "Apply Filters"}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger border-0 bg-danger-subtle text-danger shadow-sm rounded-3 py-2 px-3 mb-4 small fw-medium">
          {error}
        </div>
      )}

      {/* Results Table */}
      {searched && (
        <div className="card bg-body border shadow-sm rounded-4 overflow-hidden w-100">
          <div className="card-header bg-body border-bottom py-3 px-3 px-md-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div>
              <h6 className="mb-0 fw-bold text-body">Search Results</h6>
              <small className="text-body-secondary" style={{ fontSize: "0.8rem" }}>
                Found <span className="fw-semibold text-body">{visitors.length}</span> record{visitors.length !== 1 ? "s" : ""}
              </small>
            </div>
          </div>

          <div className="card-body p-0">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status" />
                <p className="mt-3 text-body-secondary" style={{ fontSize: "0.88rem" }}>
                  Querying database...
                </p>
              </div>
            ) : visitors.length === 0 ? (
              <div className="text-center py-5 px-3">
                <div className="mb-2">{emptySearchIcon}</div>
                <h6 className="fw-semibold text-body mb-1">No records found</h6>
                <p className="text-body-secondary mb-0" style={{ fontSize: "0.84rem" }}>
                  Try relaxing your search criteria or resetting filters.
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 w-100 history-fluid-table">
                  <thead
                    className="bg-body-tertiary text-body-secondary"
                    style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                  >
                    <tr>
                      <th className="fw-semibold ps-4 py-3 border-bottom text-nowrap" style={{ width: "6%" }}>ID</th>
                      <th className="fw-semibold py-3 border-bottom" style={{ width: "17%" }}>Visitor</th>
                      <th className="fw-semibold py-3 border-bottom" style={{ width: "13%" }}>Company</th>
                      <th className="fw-semibold py-3 border-bottom" style={{ width: "14%" }}>Purpose</th>
                      <th className="fw-semibold py-3 border-bottom" style={{ width: "13%" }}>Host</th>
                      <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "10%" }}>Date</th>
                      <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "12%" }}>Time</th>
                      <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "8%" }}>Status</th>
                      <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "7%" }}>Created By</th>
                      {onViewVisitor && (
                        <th className="fw-semibold pe-4 py-3 border-bottom text-end text-nowrap" style={{ width: "7%" }}>Action</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {visitors.map((visitor) => (
                      <tr key={visitor.id}>
                        <td className="ps-4 py-2.5 text-body-secondary text-nowrap" style={{ fontSize: "0.84rem" }}>
                          #{visitor.id}
                        </td>
                        <td className="py-2.5">
                          <div className="fw-semibold text-body text-break">{visitor.visitor_name}</div>
                          <div className="text-body-secondary" style={{ fontSize: "0.78rem" }}>
                            {visitor.mobile || "—"}
                          </div>
                        </td>
                        <td className="py-2.5 text-body-secondary text-break">
                          {visitor.company_name || "—"}
                        </td>
                        <td className="py-2.5 text-body-secondary text-break">
                          {visitor.purpose || "—"}
                        </td>
                        <td className="py-2.5 text-body fw-medium text-break">
                          {visitor.person_to_meet}
                        </td>
                        <td className="py-2.5 text-body-secondary fw-medium text-nowrap" style={{ fontSize: "0.84rem" }}>
                          {formatDate(visitor.visit_date)}
                        </td>
                        <td className="py-2.5 text-body-secondary text-nowrap" style={{ fontSize: "0.84rem" }}>
                          <span className="text-body fw-medium">{formatTime(visitor.in_time)}</span>
                          <span className="text-body-secondary mx-1">→</span>
                          <span>{visitor.out_time ? formatTime(visitor.out_time) : "—"}</span>
                        </td>
                        <td className="py-2.5 text-nowrap">
                          {visitor.status === "Inside" ? (
                            <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-2.5 py-1 fw-medium" style={{ fontSize: "0.75rem" }}>
                              ● Inside
                            </span>
                          ) : (
                            <span className="badge bg-secondary-subtle text-body-secondary border border-secondary-subtle rounded-pill px-2.5 py-1 fw-medium" style={{ fontSize: "0.75rem" }}>
                              Checked Out
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 text-body-secondary text-nowrap" style={{ fontSize: "0.82rem" }}>
                          {visitor.created_by_name || "—"}
                        </td>
                        {onViewVisitor && (
                          <td className="pe-4 py-2.5 text-end text-nowrap">
                            <button
                              type="button"
                              className="btn btn-sm bg-body-tertiary border text-body d-inline-flex align-items-center gap-1 rounded-2 px-2.5 py-1 fw-medium"
                              onClick={() => onViewVisitor(visitor.id)}
                              style={{ fontSize: "0.78rem" }}
                            >
                              {eyeIcon}
                              <span>View</span>
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 1200px) {
          .history-fluid-table th,
          .history-fluid-table td {
            padding-left: 1.15rem;
            padding-right: 1.15rem;
          }
        }
      `}</style>
    </div>
  );
}

function formatDate(dateString) {
  if (!dateString) return "—";
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  } catch {
    return "—";
  }
}

function formatTime(dateString) {
  if (!dateString) return "—";
  try {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "—";
  }
}

export default History;