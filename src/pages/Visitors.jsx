import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

function Visitors({ onViewVisitor, onNewVisitor }) {
  const [visitors, setVisitors] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Checkout modal states
  const [selectedVisitorForCheckout, setSelectedVisitorForCheckout] = useState(null);
  const [timeMode, setTimeMode] = useState("default");
  const [manualDateTime, setManualDateTime] = useState("");
  const [checkoutError, setCheckoutError] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const fetchVisitors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiFetch("/api/visitors");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch visitors");
      }

      setVisitors(data.visitors || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  const formatForDateTimeInput = (dateObj) => {
    const offset = dateObj.getTimezoneOffset() * 60000;
    return new Date(dateObj.getTime() - offset).toISOString().slice(0, 16);
  };

  const openCheckoutModal = (visitor) => {
    setSelectedVisitorForCheckout(visitor);
    setTimeMode("default");
    setCheckoutError("");
    const now = new Date();
    const inDate = new Date(visitor.in_time);
    const initialPickerDate = now < inDate ? inDate : now;
    setManualDateTime(formatForDateTimeInput(initialPickerDate));
  };

  const handleConfirmCheckout = async () => {
    if (!selectedVisitorForCheckout) return;
    setCheckoutError("");
    const inTime = new Date(selectedVisitorForCheckout.in_time);
    let selectedOutTime;

    if (timeMode === "default") {
      selectedOutTime = new Date();
    } else {
      if (!manualDateTime) {
        setCheckoutError("Please select a valid check-out date and time.");
        return;
      }
      selectedOutTime = new Date(manualDateTime);
    }

    if (selectedOutTime <= inTime) {
      setCheckoutError(
        `Check-out time cannot be earlier than or equal to check-in time (${formatDateTime(
          selectedVisitorForCheckout.in_time
        )}).`
      );
      return;
    }

    setCheckoutLoading(true);
    try {
      const payload = {};
      if (timeMode === "manual" && manualDateTime) {
        payload.out_time = manualDateTime.replace("T", " ") + ":00";
      }

      const response = await apiFetch(
        `/api/visitors/${selectedVisitorForCheckout.id}/checkout`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setCheckoutError(data.message || "Checkout failed. Please try again.");
        setCheckoutLoading(false);
        return;
      }

      setSelectedVisitorForCheckout(null);
      fetchVisitors();
    } catch (err) {
      console.error("Checkout caught error:", err);
      setCheckoutError(err.message || "An unexpected error occurred.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  const filteredVisitors = visitors.filter((visitor) => {
    const matchesStatus =
      statusFilter === "All" || visitor.status === statusFilter;

    if (!matchesStatus) return false;

    const searchText = search.toLowerCase();
    return (
      visitor.visitor_name?.toLowerCase().includes(searchText) ||
      visitor.mobile?.toLowerCase().includes(searchText) ||
      visitor.company_name?.toLowerCase().includes(searchText) ||
      visitor.person_to_meet?.toLowerCase().includes(searchText) ||
      visitor.purpose?.toLowerCase().includes(searchText)
    );
  });

  // --- Inline SVGs ---
  const userPlusIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="16" y1="11" x2="22" y2="11" />
    </svg>
  );

  const searchIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );

  const refreshIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  );

  const eyeIcon = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  const logOutIcon = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );

  const emptyUsersIcon = (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-body-secondary opacity-50">
      <path d="M17 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M9 21v-2a4 4 0 0 0-4-4H3a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="17" y1="11" x2="23" y2="11" />
    </svg>
  );

  const clockIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );

  return (
    <div className="w-100 position-relative">
      {error && (
        <div className="alert alert-danger border-0 bg-danger-subtle text-danger shadow-sm rounded-3 mb-4">
          {error}
        </div>
      )}

      {/* Full-Width Responsive Table Card */}
      <div className="card bg-body border shadow-sm rounded-4 overflow-hidden w-100">
        <div className="card-header bg-body border-bottom-0 pt-3 pb-2 px-3 px-md-4">
          <div className="row g-2 align-items-center justify-content-between">
            {/* Search Input + Status Filter */}
            <div className="col-12 col-xl-8 d-flex flex-column flex-sm-row gap-2">
              <div className="input-group flex-grow-1">
                <span className="input-group-text bg-body-tertiary text-body-secondary border-0 ps-3">
                  {searchIcon}
                </span>
                <input
                  type="text"
                  className="form-control bg-body-tertiary text-body border-0 py-2 pe-3 shadow-none"
                  placeholder="Search by name, mobile, company, host, or purpose..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ fontSize: "0.88rem" }}
                />
              </div>

              <div className="btn-group bg-body-tertiary p-1 rounded-3 border flex-shrink-0" role="group">
                {["All", "Inside", "Checked Out"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`btn btn-sm rounded-2 px-3 py-1 fw-medium border-0 ${
                      statusFilter === status
                        ? "btn-primary text-white shadow-sm"
                        : "bg-transparent text-body-secondary"
                    }`}
                    style={{ fontSize: "0.8rem" }}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Controls: Refresh + New Visitor */}
            <div className="col-12 col-xl-auto d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn bg-body-tertiary text-body d-flex align-items-center gap-2 border rounded-3 px-3 py-2 fw-medium"
                onClick={fetchVisitors}
                disabled={loading}
                style={{ fontSize: "0.84rem" }}
              >
                <span className={loading ? "spin-animation d-flex" : "d-flex"}>{refreshIcon}</span>
                <span>Refresh</span>
              </button>

              {onNewVisitor && (
                <button
                  type="button"
                  className="btn btn-primary d-flex align-items-center gap-2 shadow-sm px-4 py-2 rounded-3 fw-medium"
                  onClick={onNewVisitor}
                  style={{ fontSize: "0.84rem" }}
                >
                  {userPlusIcon}
                  <span>New Visitor</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="card-body p-0 mt-2">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
              <p className="mt-3 text-body-secondary" style={{ fontSize: "0.88rem" }}>
                Loading visitor entries...
              </p>
            </div>
          ) : filteredVisitors.length === 0 ? (
            <div className="text-center py-5 px-3">
              <div className="mb-2">{emptyUsersIcon}</div>
              <h6 className="fw-semibold text-body mb-1">No visitors found</h6>
              <p className="text-body-secondary mb-0" style={{ fontSize: "0.84rem" }}>
                {search || statusFilter !== "All"
                  ? "No records match your current search or status filter."
                  : "There are currently no visitor entries."}
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 w-100 visitors-fluid-table">
                <thead
                  className="bg-body-tertiary text-body-secondary"
                  style={{ fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                >
                  <tr>
                    <th className="fw-semibold ps-4 py-3 border-bottom text-nowrap" style={{ width: "6%" }}>ID</th>
                    <th className="fw-semibold py-3 border-bottom" style={{ width: "18%" }}>Visitor</th>
                    <th className="fw-semibold py-3 border-bottom" style={{ width: "14%" }}>Company</th>
                    <th className="fw-semibold py-3 border-bottom" style={{ width: "14%" }}>Host</th>
                    <th className="fw-semibold py-3 border-bottom d-none d-xl-table-cell" style={{ width: "14%" }}>Purpose</th>
                    <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "11%" }}>In Time</th>
                    <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "11%" }}>Out Time</th>
                    <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "10%" }}>Status</th>
                    <th className="fw-semibold pe-4 py-3 border-bottom text-end text-nowrap" style={{ width: "12%" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVisitors.map((visitor) => (
                    <tr key={visitor.id}>
                      <td className="ps-4 py-3 text-body-secondary text-nowrap" style={{ fontSize: "0.85rem" }}>
                        #{visitor.id}
                      </td>
                      <td className="py-3">
                        <div className="fw-semibold text-body text-break">{visitor.visitor_name}</div>
                        <div className="text-body-secondary" style={{ fontSize: "0.78rem" }}>
                          {visitor.mobile || "—"}
                        </div>
                      </td>
                      <td className="py-3 text-body-secondary text-break">
                        {visitor.company_name || "—"}
                      </td>
                      <td className="py-3 text-body fw-medium text-break">
                        {visitor.person_to_meet}
                      </td>
                      <td className="py-3 text-body-secondary d-none d-xl-table-cell text-break">
                        {visitor.purpose || "—"}
                      </td>
                      <td className="py-3 text-body-secondary text-nowrap" style={{ fontSize: "0.84rem" }}>
                        {formatDateTime(visitor.in_time)}
                      </td>
                      <td className="py-3 text-body-secondary text-nowrap" style={{ fontSize: "0.84rem" }}>
                        {visitor.out_time ? formatDateTime(visitor.out_time) : "—"}
                      </td>
                      <td className="py-3 text-nowrap">
                        {visitor.status === "Inside" ? (
                          <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1 fw-medium">
                            ● Inside
                          </span>
                        ) : (
                          <span className="badge bg-secondary-subtle text-body-secondary border border-secondary-subtle rounded-pill px-3 py-1 fw-medium">
                            Checked Out
                          </span>
                        )}
                      </td>
                      <td className="pe-4 py-3 text-end text-nowrap">
                        <div className="d-inline-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm bg-body-tertiary border text-body d-flex align-items-center gap-1 rounded-3 px-3 py-1 fw-medium"
                            onClick={() => onViewVisitor(visitor.id)}
                            style={{ fontSize: "0.8rem" }}
                          >
                            {eyeIcon}
                            <span>View</span>
                          </button>

                          {visitor.status === "Inside" && (
                            <button
                              type="button"
                              className="btn btn-sm btn-danger shadow-sm d-flex align-items-center gap-1 rounded-3 px-3 py-1 fw-medium"
                              onClick={() => openCheckoutModal(visitor)}
                              style={{ fontSize: "0.8rem" }}
                            >
                              {logOutIcon}
                              <span>Check Out</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      {selectedVisitorForCheckout && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.55)", zIndex: 1050 }}
        >
          <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "450px" }}>
            <div className="modal-content bg-body border shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header border-bottom py-3 px-4 bg-body-tertiary">
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-danger-subtle p-2 rounded-3 text-danger d-flex align-items-center justify-content-center">
                    {clockIcon}
                  </div>
                  <h6 className="modal-title fw-bold text-body mb-0">Check Out Visitor</h6>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedVisitorForCheckout(null)}
                />
              </div>

              <div className="modal-body p-4">
                {checkoutError && (
                  <div className="alert alert-danger bg-danger-subtle text-danger py-2 px-3 small border-0 rounded-3 mb-3 fw-medium">
                    {checkoutError}
                  </div>
                )}

                <p className="text-body-secondary mb-3" style={{ fontSize: "0.85rem" }}>
                  Confirm checkout for <strong className="text-body">{selectedVisitorForCheckout.visitor_name}</strong> (Pass #{selectedVisitorForCheckout.id}) and choose the checkout timestamp.
                </p>

                <div className="d-flex flex-column gap-3">
                  {/* Default Time Option */}
                  <label
                    className={`p-3 border rounded-3 d-flex align-items-start gap-3 ${
                      timeMode === "default"
                        ? "border-danger bg-danger-subtle"
                        : "bg-body-tertiary"
                    }`}
                    style={{ cursor: "pointer" }}
                  >
                    <input
                      type="radio"
                      name="checkout_time_type"
                      checked={timeMode === "default"}
                      onChange={() => setTimeMode("default")}
                      className="form-check-input mt-1"
                    />
                    <div>
                      <div className="fw-semibold text-body" style={{ fontSize: "0.9rem" }}>
                        Current System Time (Default)
                      </div>
                    </div>
                  </label>

                  {/* Manual Time Option */}
                  <label
                    className={`p-3 border rounded-3 d-flex align-items-start gap-3 ${
                      timeMode === "manual"
                        ? "border-danger bg-danger-subtle"
                        : "bg-body-tertiary"
                    }`}
                    style={{ cursor: "pointer" }}
                  >
                    <input
                      type="radio"
                      name="checkout_time_type"
                      checked={timeMode === "manual"}
                      onChange={() => setTimeMode("manual")}
                      className="form-check-input mt-1"
                    />
                    <div className="w-100">
                      <div className="fw-semibold text-body" style={{ fontSize: "0.9rem" }}>
                        Custom / Manual Time
                      </div>

                      {timeMode === "manual" && (
                        <div className="mt-2">
                          <input
                            type="datetime-local"
                            value={manualDateTime}
                            onChange={(e) => setManualDateTime(e.target.value)}
                            className="form-control form-control-sm bg-body border"
                            required
                            style={{ fontSize: "0.85rem" }}
                          />
                        </div>
                      )}
                    </div>
                  </label>
                </div>
              </div>

              <div className="modal-footer border-top py-2 px-4 bg-body-tertiary d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary rounded-3 px-3"
                  onClick={() => setSelectedVisitorForCheckout(null)}
                  disabled={checkoutLoading}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger rounded-3 px-4 fw-medium shadow-sm"
                  onClick={handleConfirmCheckout}
                  disabled={checkoutLoading}
                >
                  {checkoutLoading ? "Checking Out..." : "Confirm & Check Out"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .spin-animation {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        @media (min-width: 1200px) {
          .visitors-fluid-table {
            table-layout: auto;
            width: 100%;
          }
          .visitors-fluid-table th,
          .visitors-fluid-table td {
            padding-left: 1.25rem;
            padding-right: 1.25rem;
          }
        }
      `}</style>
    </div>
  );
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

export default Visitors;