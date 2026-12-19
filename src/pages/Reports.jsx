import React, { useState } from "react";
import * as XLSX from "xlsx";
import { apiFetch } from "../api";

function Reports() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [summary, setSummary] = useState({
    totalVisitors: 0,
    currentlyInside: 0,
    checkedOut: 0,
    averageDuration: 0
  });

  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const generateReport = async (e) => {
    if (e) e.preventDefault();
    try {
      setLoading(true);
      setError("");
      setSearched(true);

      const params = new URLSearchParams();
      if (from) params.append("from", from);
      if (to) params.append("to", to);

      const [summaryResponse, visitorsResponse] = await Promise.all([
        apiFetch(`/api/visitors/reports/summary?${params.toString()}`),
        apiFetch(`/api/visitors/reports/visitors?${params.toString()}`)
      ]);

      const summaryData = await summaryResponse.json();
      const visitorsData = await visitorsResponse.json();

      if (!summaryResponse.ok) {
        throw new Error(summaryData.message || "Failed to generate report summary");
      }
      if (!visitorsResponse.ok) {
        throw new Error(visitorsData.message || "Failed to fetch report visitors");
      }

      setSummary(summaryData.summary);
      setVisitors(visitorsData.visitors || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const exportToExcel = () => {
    if (visitors.length === 0) {
      alert("There is no visitor data to export.");
      return;
    }

    const excelData = visitors.map((visitor) => ({
      "Visitor ID": visitor.id,
      "Visitor Name": visitor.visitor_name,
      "Mobile": visitor.mobile || "",
      "Company": visitor.company_name || "",
      "Purpose": visitor.purpose || "",
      "Person To Meet": visitor.person_to_meet || "",
      "Created By": visitor.created_by_name || "",
      "Visit Date": formatDate(visitor.visit_date),
      "In Time": formatDateTime(visitor.in_time),
      "Out Time": visitor.out_time ? formatDateTime(visitor.out_time) : "",
      "Duration": visitor.out_time
        ? formatDuration(calculateDuration(visitor.in_time, visitor.out_time))
        : "",
      "Status": visitor.status
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Visitors");

    let fileName = "Visitor_Report";
    if (from && to) fileName = `Visitor_Report_${from}_to_${to}`;
    else if (from) fileName = `Visitor_Report_from_${from}`;
    else if (to) fileName = `Visitor_Report_upto_${to}`;

    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  };

  const printReport = () => {
    if (visitors.length === 0) {
      alert("There is no visitor data to print.");
      return;
    }
    window.print();
  };

  const resetReport = () => {
    setFrom("");
    setTo("");
    setSummary({
      totalVisitors: 0,
      currentlyInside: 0,
      checkedOut: 0,
      averageDuration: 0
    });
    setVisitors([]);
    setSearched(false);
    setError("");
  };

  // --- Inline SVGs ---
  const fileTextIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );

  const resetIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );

  const printIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  );

  const downloadIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );

  const usersIcon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );

  const insideIcon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  );

  const checkoutIcon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="22" y1="11" x2="16" y2="11" />
    </svg>
  );

  const clockIcon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );

  const emptyReportIcon = (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-body-secondary opacity-50">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );

  return (
    <div className="w-100">
      {/* Filter Card (Hidden when printing) */}
      <form
        onSubmit={generateReport}
        className="card bg-body border shadow-sm rounded-4 mb-4 d-print-none w-100"
      >
        <div className="card-body p-3 p-md-4">
          <div className="row g-3 align-items-end">
            <div className="col-12 col-sm-6 col-lg-3">
              <label
                className="form-label fw-semibold text-body-secondary mb-1"
                style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
              >
                From Date
              </label>
              <input
                type="date"
                className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                style={{ fontSize: "0.86rem" }}
              />
            </div>

            <div className="col-12 col-sm-6 col-lg-3">
              <label
                className="form-label fw-semibold text-body-secondary mb-1"
                style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
              >
                To Date
              </label>
              <input
                type="date"
                className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                style={{ fontSize: "0.86rem" }}
              />
            </div>

            <div className="col-12 col-lg-6 d-flex flex-wrap flex-sm-nowrap justify-content-lg-end gap-2">
              <button
                type="submit"
                className="btn btn-primary d-flex align-items-center justify-content-center gap-2 shadow-sm px-4 py-2 rounded-3 flex-grow-1 flex-lg-grow-0 fw-medium"
                disabled={loading}
                style={{ fontSize: "0.85rem" }}
              >
                {loading ? (
                  <span className="spinner-border spinner-border-sm" role="status" />
                ) : (
                  fileTextIcon
                )}
                <span>{loading ? "Generating..." : "Generate Report"}</span>
              </button>

              <button
                type="button"
                className="btn bg-body-tertiary text-body d-flex align-items-center justify-content-center gap-2 border px-3 py-2 rounded-3 fw-medium"
                onClick={resetReport}
                style={{ fontSize: "0.85rem" }}
              >
                {resetIcon}
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger border-0 bg-danger-subtle text-danger shadow-sm rounded-3 py-2.5 px-3 mb-4 d-print-none small fw-medium">
          {error}
        </div>
      )}

      {/* Printable & Theme-Adaptive Report Area */}
      {searched && (
        <div id="print-report" className="w-100">
          {/* Print Title Banner */}
          <div className="text-center mb-4 py-3 px-3 bg-body border rounded-4 shadow-sm print-banner">
            <h4 className="fw-bold mb-1 text-body">Visitor Summary Report</h4>
            <p className="text-body-secondary mb-2" style={{ fontSize: "0.82rem" }}>
              Reception Management System
            </p>
            {(from || to) ? (
              <span
                className="badge bg-body-tertiary text-body border px-3 py-1.5 rounded-pill fw-medium"
                style={{ fontSize: "0.78rem" }}
              >
                {from && `From: ${formatDate(from)}`}
                {from && to && "  —  "}
                {to && `To: ${formatDate(to)}`}
              </span>
            ) : (
              <span
                className="badge bg-body-tertiary text-body-secondary border px-3 py-1.5 rounded-pill fw-medium"
                style={{ fontSize: "0.78rem" }}
              >
                All-Time Visitor Records
              </span>
            )}
          </div>

          {/* Key Metrics Cards */}
          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6 col-xl-3">
              <div className="card bg-body border shadow-sm rounded-4 h-100">
                <div className="card-body p-3 p-md-4 d-flex align-items-center justify-content-between">
                  <div>
                    <p
                      className="text-body-secondary fw-semibold mb-1"
                      style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      Total Visitors
                    </p>
                    <h3 className="mb-0 fw-bold text-body">{summary.totalVisitors}</h3>
                  </div>
                  <div
                    className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: "44px", height: "44px" }}
                  >
                    {usersIcon}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <div className="card bg-body border shadow-sm rounded-4 h-100">
                <div className="card-body p-3 p-md-4 d-flex align-items-center justify-content-between">
                  <div>
                    <p
                      className="text-body-secondary fw-semibold mb-1"
                      style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      Currently Inside
                    </p>
                    <h3 className="mb-0 fw-bold text-success">{summary.currentlyInside}</h3>
                  </div>
                  <div
                    className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: "44px", height: "44px" }}
                  >
                    {insideIcon}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <div className="card bg-body border shadow-sm rounded-4 h-100">
                <div className="card-body p-3 p-md-4 d-flex align-items-center justify-content-between">
                  <div>
                    <p
                      className="text-body-secondary fw-semibold mb-1"
                      style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      Checked Out
                    </p>
                    <h3 className="mb-0 fw-bold text-body-secondary">{summary.checkedOut}</h3>
                  </div>
                  <div
                    className="rounded-circle bg-secondary-subtle text-body-secondary d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: "44px", height: "44px" }}
                  >
                    {checkoutIcon}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <div className="card bg-body border shadow-sm rounded-4 h-100">
                <div className="card-body p-3 p-md-4 d-flex align-items-center justify-content-between">
                  <div>
                    <p
                      className="text-body-secondary fw-semibold mb-1"
                      style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      Avg. Duration
                    </p>
                    <h3 className="mb-0 fw-bold text-primary">{formatDuration(summary.averageDuration)}</h3>
                  </div>
                  <div
                    className="rounded-circle bg-info-subtle text-info d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: "44px", height: "44px" }}
                  >
                    {clockIcon}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visitor List Card */}
          <div className="card bg-body border shadow-sm rounded-4 overflow-hidden w-100">
            <div className="card-header bg-body border-bottom py-3 px-3 px-md-4 d-print-none">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div>
                  <h6 className="mb-0 fw-bold text-body">Detailed Visitor Logs</h6>
                  <small className="text-body-secondary" style={{ fontSize: "0.8rem" }}>
                    Total records found: <span className="fw-semibold text-body">{visitors.length}</span>
                  </small>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-sm bg-body-tertiary text-body border d-flex align-items-center gap-2 rounded-3 px-3 py-2 fw-medium"
                    onClick={printReport}
                    disabled={visitors.length === 0}
                    style={{ fontSize: "0.82rem" }}
                  >
                    {printIcon}
                    <span>Print</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm btn-success d-flex align-items-center gap-2 shadow-sm rounded-3 px-3 py-2 fw-medium"
                    onClick={exportToExcel}
                    disabled={visitors.length === 0}
                    style={{ fontSize: "0.82rem" }}
                  >
                    {downloadIcon}
                    <span>Export Excel</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="card-body p-0">
              {loading ? (
                <div className="text-center py-5 d-print-none">
                  <div className="spinner-border text-primary" role="status" />
                  <p className="mt-3 text-body-secondary" style={{ fontSize: "0.88rem" }}>
                    Generating data breakdown...
                  </p>
                </div>
              ) : visitors.length === 0 ? (
                <div className="text-center py-5 px-3 d-print-none">
                  <div className="mb-2">{emptyReportIcon}</div>
                  <h6 className="fw-semibold text-body mb-1">No records found</h6>
                  <p className="text-body-secondary mb-0" style={{ fontSize: "0.84rem" }}>
                    No visitor logs match the selected timeframe.
                  </p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0 w-100 reports-fluid-table">
                    <thead
                      className="bg-body-tertiary text-body-secondary"
                      style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      <tr>
                        <th className="fw-semibold ps-4 py-3 border-bottom text-nowrap" style={{ width: "6%" }}>ID</th>
                        <th className="fw-semibold py-3 border-bottom" style={{ width: "16%" }}>Visitor</th>
                        <th className="fw-semibold py-3 border-bottom" style={{ width: "12%" }}>Company</th>
                        <th className="fw-semibold py-3 border-bottom" style={{ width: "13%" }}>Purpose</th>
                        <th className="fw-semibold py-3 border-bottom" style={{ width: "12%" }}>Host</th>
                        <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "9%" }}>Created By</th>
                        <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "9%" }}>Date</th>
                        <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "11%" }}>In / Out</th>
                        <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "6%" }}>Duration</th>
                        <th className="fw-semibold pe-4 py-3 border-bottom text-end text-nowrap" style={{ width: "6%" }}>Status</th>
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
                          <td className="py-2.5 text-body-secondary text-nowrap" style={{ fontSize: "0.82rem" }}>
                            {visitor.created_by_name || "—"}
                          </td>
                          <td className="py-2.5 text-body-secondary fw-medium text-nowrap" style={{ fontSize: "0.84rem" }}>
                            {formatDate(visitor.visit_date)}
                          </td>
                          <td className="py-2.5 text-body-secondary text-nowrap" style={{ fontSize: "0.84rem" }}>
                            <span className="text-body fw-medium">{formatTime(visitor.in_time)}</span>
                            <span className="text-body-secondary mx-1">→</span>
                            <span>{visitor.out_time ? formatTime(visitor.out_time) : "—"}</span>
                          </td>
                          <td className="py-2.5 text-body-secondary fw-medium text-nowrap" style={{ fontSize: "0.82rem" }}>
                            {visitor.out_time
                              ? formatDuration(calculateDuration(visitor.in_time, visitor.out_time))
                              : "—"}
                          </td>
                          <td className="pe-4 py-2.5 text-end text-nowrap">
                            {visitor.status === "Inside" ? (
                              <span
                                className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-2.5 py-1 fw-medium"
                                style={{ fontSize: "0.75rem" }}
                              >
                                ● Inside
                              </span>
                            ) : (
                              <span
                                className="badge bg-secondary-subtle text-body-secondary border border-secondary-subtle rounded-pill px-2.5 py-1 fw-medium"
                                style={{ fontSize: "0.75rem" }}
                              >
                                Checked Out
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Print Isolation & Light Paper Override */}
      <style>{`
        @media (min-width: 1200px) {
          .reports-fluid-table th,
          .reports-fluid-table td {
            padding-left: 1.1rem;
            padding-right: 1.1rem;
          }
        }
        @media print {
          html, body {
            background-color: #ffffff !important;
            color: #212529 !important;
            margin: 0 !important;
            padding: 0 !important;
            height: auto !important;
            min-height: auto !important;
            overflow: visible !important;
          }
          aside,
          header,
          .d-print-none {
            display: none !important;
          }
          .main-content-wrapper,
          main {
            margin-left: 0 !important;
            padding: 0 !important;
            min-height: auto !important;
            background: #ffffff !important;
          }
          #print-report {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .card, .print-banner {
            background-color: #ffffff !important;
            color: #212529 !important;
            box-shadow: none !important;
            border: 1px solid #dee2e6 !important;
          }
          .bg-body, .bg-body-tertiary {
            background-color: #f8f9fa !important;
            color: #212529 !important;
          }
          .text-body, .text-body-secondary {
            color: #212529 !important;
          }
          table {
            border-collapse: collapse !important;
            width: 100% !important;
          }
          table td, table th {
            background-color: #ffffff !important;
            color: #212529 !important;
            border: 1px solid #dee2e6 !important;
            padding: 6px 8px !important;
          }
        }
      `}</style>
    </div>
  );
}

// Utility Helper Functions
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

function formatDateTime(dateString) {
  if (!dateString) return "—";
  try {
    const date = new Date(dateString);
    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch {
    return "—";
  }
}

function calculateDuration(start, end) {
  const startTime = new Date(start).getTime();
  const endTime = new Date(end).getTime();
  return Math.round((endTime - startTime) / 60000);
}

function formatDuration(minutes) {
  if (!minutes || minutes <= 0) return "0 min";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours} hr`;
  return `${hours} hr ${mins} min`;
}

export default Reports;