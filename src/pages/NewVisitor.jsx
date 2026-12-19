import React, { useState } from "react";
import { apiFetch } from "../api";

function NewVisitor({ onViewVisitor }) {
  const initialFormState = {
    visitor_name: "",
    mobile: "",
    address: "",
    company_name: "",
    person_to_meet: "",
    purpose: "",
    other_details: "",
    accompanying_visitors: []
  };

  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [timeMode, setTimeMode] = useState("default");
  const [manualDateTime, setManualDateTime] = useState(() => {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset).toISOString().slice(0, 16);
  });
  const [mobileError, setMobileError] = useState("");

  const handleMobileChange = (e) => {
    const value = e.target.value;

    if (/[^0-9]/.test(value)) {
      setMobileError("Only numbers (0-9) are allowed.");
    } else if (value.length > 0 && value.length < 10) {
      setMobileError("Mobile number should be 10 digits.");
    } else {
      setMobileError("");
    }

    const cleanValue = value.replace(/\D/g, "");

    setFormData((prev) => ({
      ...prev,
      mobile: cleanValue
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const addAccompanyingMember = () => {
    setFormData((prev) => ({
      ...prev,
      accompanying_visitors: [...prev.accompanying_visitors, { name: "", mobile: "" }]
    }));
  };

  const removeAccompanyingMember = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      accompanying_visitors: prev.accompanying_visitors.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const handleAccompanyingChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.accompanying_visitors];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, accompanying_visitors: updated };
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.mobile.length !== 10) {
      setMobileError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (mobileError) return;
    setShowTimeModal(true);
  };

  const executeRegistration = async () => {
    setShowTimeModal(false);
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const validMembers = formData.accompanying_visitors.filter(
        (m) => m.name && m.name.trim() !== ""
      );

      let finalOtherDetails = formData.other_details.trim();
      if (validMembers.length > 0) {
        const groupTag = `__GROUP_DATA__${JSON.stringify(validMembers)}__END_GROUP__`;
        finalOtherDetails = finalOtherDetails
          ? `${groupTag}\n${finalOtherDetails}`
          : groupTag;
      }

      const payload = {
        visitor_name: formData.visitor_name,
        mobile: formData.mobile,
        address: formData.address,
        company_name: formData.company_name,
        person_to_meet: formData.person_to_meet,
        purpose: formData.purpose,
        other_details: finalOtherDetails
      };

      if (timeMode === "manual" && manualDateTime) {
        payload.in_time = manualDateTime.replace("T", " ") + ":00";
      }

      const response = await apiFetch("/api/visitors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to register visitor");
      }

      setMessage(`Visitor registered successfully. ID: ${data.visitorId}`);
      setFormData(initialFormState);
      setMobileError("");

      if (onViewVisitor && data.visitorId) {
        onViewVisitor(data.visitorId);
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFormData(initialFormState);
    setMessage("");
    setError("");
    setMobileError("");
  };

  // --- Inline SVGs ---
  const userPlusIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="16" y1="11" x2="22" y2="11" />
    </svg>
  );

  const resetIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );

  const checkIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  const clockIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );

  const trashIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );

  const hasGroup = formData.accompanying_visitors.length > 0;

  return (
    <div className="w-100 position-relative">
      {/* Main Form Card */}
      <div className="card bg-body border shadow-sm rounded-4 overflow-hidden w-100">
        <div className="card-body p-3 p-md-4">
          {/* Notifications */}
          {message && (
            <div className="alert alert-success border-0 bg-success-subtle text-success d-flex align-items-center gap-2 rounded-3 mb-3 py-2 px-3 small fw-medium">
              {checkIcon}
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="alert alert-danger border-0 bg-danger-subtle text-danger rounded-3 mb-3 py-2 px-3 small fw-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleFormSubmit}>
            <div className="row g-3">
              {/* Section 1: Visitor Information */}
              <div className="col-12">
                <div
                  className="fw-bold text-uppercase text-body-secondary border-bottom pb-2"
                  style={{ fontSize: "0.72rem", letterSpacing: "0.05em" }}
                >
                  1. Visitor Information {hasGroup && "(Lead / Primary Contact)"}
                </div>
              </div>

              {/* Visitor Name */}
              <div className="col-12 col-md-4">
                <label className="form-label fw-semibold text-body mb-1" style={{ fontSize: "0.82rem" }}>
                  Visitor Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  name="visitor_name"
                  value={formData.visitor_name}
                  onChange={handleChange}
                  className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                  placeholder="e.g. Chirag Jain"
                  required
                  style={{ fontSize: "0.88rem" }}
                />
              </div>

              {/* Mobile */}
              <div className="col-12 col-md-4">
                <label className="form-label fw-semibold text-body mb-1" style={{ fontSize: "0.82rem" }}>
                  Mobile Number <span className="text-danger">*</span>
                </label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleMobileChange}
                  className={`form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none ${
                    mobileError ? "is-invalid border border-danger" : ""
                  }`}
                  placeholder="e.g. 9876543210"
                  maxLength={10}
                  required
                  style={{ fontSize: "0.88rem" }}
                />
                {mobileError && (
                  <div className="text-danger mt-1 fw-medium" style={{ fontSize: "0.76rem" }}>
                    {mobileError}
                  </div>
                )}
              </div>

              {/* Company Name */}
              <div className="col-12 col-md-4">
                <label className="form-label fw-semibold text-body mb-1" style={{ fontSize: "0.82rem" }}>
                  Company Name
                </label>
                <input
                  type="text"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                  placeholder="Organization or company"
                  style={{ fontSize: "0.88rem" }}
                />
              </div>

              {/* Address */}
              <div className="col-12">
                <label className="form-label fw-semibold text-body mb-1" style={{ fontSize: "0.82rem" }}>
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                  placeholder="Street address or city"
                  style={{ fontSize: "0.88rem" }}
                />
              </div>

              {/* Accompanying Persons Section */}
              <div className="col-12 pt-2">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-2 mb-2">
                  <div
                    className="fw-bold text-uppercase text-body-secondary"
                    style={{ fontSize: "0.72rem", letterSpacing: "0.05em" }}
                  >
                    Accompanying Persons ({formData.accompanying_visitors.length + 1} Total in Group)
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm rounded-3 d-flex align-items-center gap-1 py-1 px-3 fw-medium"
                    onClick={addAccompanyingMember}
                    style={{ fontSize: "0.78rem" }}
                  >
                    + Add Accompanying Person
                  </button>
                </div>

                {formData.accompanying_visitors.length > 0 && (
                  <div className="d-flex flex-column gap-2 mt-2">
                    {formData.accompanying_visitors.map((member, index) => (
                      <div
                        key={index}
                        className="d-flex flex-wrap flex-sm-nowrap align-items-center gap-2 p-2 bg-body-tertiary rounded-3 border"
                      >
                        <span
                          className="badge bg-secondary-subtle text-body border rounded-pill px-2.5 py-1 flex-shrink-0"
                          style={{ fontSize: "0.72rem" }}
                        >
                          Person #{index + 2}
                        </span>
                        <input
                          type="text"
                          placeholder="Full Name *"
                          value={member.name}
                          onChange={(e) => handleAccompanyingChange(index, "name", e.target.value)}
                          className="form-control form-control-sm bg-body text-body border shadow-none"
                          required
                          style={{ fontSize: "0.84rem" }}
                        />
                        <input
                          type="tel"
                          placeholder="Mobile (Optional)"
                          maxLength={10}
                          value={member.mobile}
                          onChange={(e) =>
                            handleAccompanyingChange(index, "mobile", e.target.value.replace(/\D/g, ""))
                          }
                          className="form-control form-control-sm bg-body text-body border shadow-none"
                          style={{ fontSize: "0.84rem", maxWidth: "180px" }}
                        />
                        <button
                          type="button"
                          className="btn btn-sm text-danger border-0 d-flex align-items-center justify-content-center p-1.5 rounded-2 flex-shrink-0"
                          onClick={() => removeAccompanyingMember(index)}
                          title="Remove Person"
                        >
                          {trashIcon}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Section 2: Visit Details */}
              <div className="col-12 pt-2">
                <div
                  className="fw-bold text-uppercase text-body-secondary border-bottom pb-2"
                  style={{ fontSize: "0.72rem", letterSpacing: "0.05em" }}
                >
                  2. Visit Details
                </div>
              </div>

              {/* Person to Meet */}
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold text-body mb-1" style={{ fontSize: "0.82rem" }}>
                  Host / Person to Meet <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  name="person_to_meet"
                  value={formData.person_to_meet}
                  onChange={handleChange}
                  className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                  placeholder="Employee or department"
                  required
                  style={{ fontSize: "0.88rem" }}
                />
              </div>

              {/* Purpose */}
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold text-body mb-1" style={{ fontSize: "0.82rem" }}>
                  Purpose of Visit <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                  placeholder="e.g. Interview, Business Meeting, Delivery"
                  required
                  style={{ fontSize: "0.88rem" }}
                />
              </div>

              {/* Other details */}
              <div className="col-12">
                <label className="form-label fw-semibold text-body mb-1" style={{ fontSize: "0.82rem" }}>
                  Additional Notes / Details
                </label>
                <textarea
                  name="other_details"
                  value={formData.other_details}
                  onChange={handleChange}
                  className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                  rows="2"
                  placeholder="Asset details, pass numbers, or other observations..."
                  style={{ fontSize: "0.88rem" }}
                />
              </div>

              {/* Action Buttons */}
              <div className="col-12 d-flex flex-wrap align-items-center justify-content-end gap-2 pt-3 border-top mt-2">
                <button
                  type="button"
                  className="btn bg-body-tertiary text-body d-flex align-items-center gap-2 border px-3 py-2 rounded-3 fw-medium"
                  onClick={handleClear}
                  style={{ fontSize: "0.84rem" }}
                >
                  {resetIcon}
                  <span>Clear Form</span>
                </button>

                <button
                  type="submit"
                  className="btn btn-primary d-flex align-items-center gap-2 shadow-sm px-4 py-2 rounded-3 fw-medium"
                  disabled={loading}
                  style={{ fontSize: "0.84rem" }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                      <span>Registering...</span>
                    </>
                  ) : (
                    <>
                      {userPlusIcon}
                      <span>
                        Register Visitor {hasGroup && `(${formData.accompanying_visitors.length + 1} Persons)`}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Check-In Time Selection Modal */}
      {showTimeModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.55)", zIndex: 1050 }}
        >
          <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "430px" }}>
            <div className="modal-content bg-body border shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header border-bottom py-2.5 px-4 bg-body-tertiary">
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-primary-subtle p-2 rounded-3 text-primary d-flex align-items-center justify-content-center">
                    {clockIcon}
                  </div>
                  <h6 className="modal-title fw-bold text-body mb-0">Select Check-In Time</h6>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowTimeModal(false)}
                />
              </div>

              <div className="modal-body p-4">
                <p className="text-body-secondary mb-3" style={{ fontSize: "0.84rem" }}>
                  Choose how you want to record the entry timestamp for this visitor.
                </p>

                <div className="d-flex flex-column gap-2.5">
                  {/* Default / System Time Option */}
                  <label
                    className={`p-3 border rounded-3 d-flex align-items-center gap-3 ${
                      timeMode === "default"
                        ? "border-primary bg-primary-subtle"
                        : "bg-body-tertiary"
                    }`}
                    style={{ cursor: "pointer" }}
                  >
                    <input
                      type="radio"
                      name="checkin_time_type"
                      checked={timeMode === "default"}
                      onChange={() => setTimeMode("default")}
                      className="form-check-input mt-0"
                    />
                    <div className="fw-semibold text-body" style={{ fontSize: "0.88rem" }}>
                      Current System Time (Default)
                    </div>
                  </label>

                  {/* Manual Time Option */}
                  <label
                    className={`p-3 border rounded-3 d-flex align-items-start gap-3 ${
                      timeMode === "manual"
                        ? "border-primary bg-primary-subtle"
                        : "bg-body-tertiary"
                    }`}
                    style={{ cursor: "pointer" }}
                  >
                    <input
                      type="radio"
                      name="checkin_time_type"
                      checked={timeMode === "manual"}
                      onChange={() => setTimeMode("manual")}
                      className="form-check-input mt-1"
                    />
                    <div className="w-100">
                      <div className="fw-semibold text-body" style={{ fontSize: "0.88rem" }}>
                        Custom / Manual Time
                      </div>

                      {timeMode === "manual" && (
                        <div className="mt-2">
                          <input
                            type="datetime-local"
                            value={manualDateTime}
                            onChange={(e) => setManualDateTime(e.target.value)}
                            className="form-control form-control-sm bg-body text-body border"
                            required
                            style={{ fontSize: "0.84rem" }}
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
                  onClick={() => setShowTimeModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-primary rounded-3 px-4 fw-medium shadow-sm"
                  onClick={executeRegistration}
                >
                  Confirm & Register
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NewVisitor;