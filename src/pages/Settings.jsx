import React, { useState } from "react";
import { apiFetch, API_URL } from "../api";

function Settings({ user }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

  const [loading, setLoading] = useState(false);
  const [backupLoading, setBackupLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const changePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await apiFetch("/api/auth/change-password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          currentPassword,
          newPassword
        })
      });

      if (!response) return;

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to change password");
      }

      setMessage("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadBackup = async () => {
    try {
      setError("");
      setMessage("");
      setBackupLoading(true);

      const token = localStorage.getItem("token");
      const baseUrl = API_URL || "http://localhost:5001";
      const response = await fetch(`${baseUrl}/api/settings/backup`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Backup failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      const date = new Date().toISOString().slice(0, 10);
      link.download = `reception_backup_${date}.sql`;

      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setMessage("Database backup downloaded successfully.");
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setBackupLoading(false);
    }
  };

  // --- Inline SVGs ---
  const keyIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="15.5" r="4.5" />
      <circle cx="7.5" cy="15.5" r="1.5" />
      <path d="m10.7 12.3 8.8-8.8" />
      <path d="m16 7 2.5 2.5" />
      <path d="m18.5 4.5 2 2" />
    </svg>
  );

  const databaseIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );

  const downloadIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );

  const checkIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  const shieldAlertIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );

  const eyeIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  const eyeOffIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

  const userInitial = user?.fullName
    ? user.fullName.charAt(0).toUpperCase()
    : "U";

  return (
    <div className="w-100">
      {/* Global Alerts */}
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

      <div className="row g-3 g-md-4">
        {/* Account Profile Card */}
        <div className="col-12 col-lg-6">
          <div className="card bg-body border shadow-sm rounded-4 h-100">
            <div className="card-header bg-body border-bottom py-3 px-3 px-md-4 d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-circle bg-primary-subtle text-primary fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: "42px", height: "42px", fontSize: "1.05rem" }}
                >
                  {userInitial}
                </div>
                <div>
                  <h6 className="fw-bold mb-0 text-body" style={{ fontSize: "0.95rem" }}>
                    Account Profile
                  </h6>
                  <small className="text-body-secondary" style={{ fontSize: "0.78rem" }}>
                    Active session identity and role privileges
                  </small>
                </div>
              </div>

              <span
                className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1.5 fw-semibold"
                style={{ fontSize: "0.76rem" }}
              >
                {user?.role || "Staff"}
              </span>
            </div>

            <div className="card-body p-3 p-md-4 d-flex flex-column justify-content-between">
              <div className="row g-3">
                <div className="col-12">
                  <label
                    className="form-label fw-semibold text-body-secondary mb-1"
                    style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                  >
                    Full Name
                  </label>
                  <div className="form-control bg-body-tertiary border-0 py-2 px-3 rounded-3 text-body fw-medium" style={{ fontSize: "0.88rem" }}>
                    {user?.fullName || "N/A"}
                  </div>
                </div>

                <div className="col-12">
                  <label
                    className="form-label fw-semibold text-body-secondary mb-1"
                    style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                  >
                    Username
                  </label>
                  <div className="form-control bg-body-tertiary border-0 py-2 px-3 rounded-3 text-body fw-medium" style={{ fontSize: "0.88rem" }}>
                    {user?.username || "N/A"}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-top d-flex align-items-center justify-content-between text-body-secondary" style={{ fontSize: "0.78rem" }}>
                <span>Account Status</span>
                <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-2.5 py-1 fw-medium">
                  ● Active
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Change Password Card */}
        <div className="col-12 col-lg-6">
          <div className="card bg-body border shadow-sm rounded-4 h-100">
            <div className="card-header bg-body border-bottom py-3 px-3 px-md-4 d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-2">
                <span className="bg-primary-subtle text-primary p-2 rounded-3 d-flex align-items-center justify-content-center">
                  {keyIcon}
                </span>
                <div>
                  <h6 className="fw-bold mb-0 text-body" style={{ fontSize: "0.95rem" }}>
                    Change Password
                  </h6>
                  <small className="text-body-secondary" style={{ fontSize: "0.78rem" }}>
                    Update your login credentials
                  </small>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-sm bg-body-tertiary text-body-secondary border rounded-3 px-2.5 py-1 d-flex align-items-center gap-1.5 fw-medium"
                onClick={() => setShowPasswords(!showPasswords)}
                style={{ fontSize: "0.78rem" }}
              >
                {showPasswords ? eyeOffIcon : eyeIcon}
                <span>{showPasswords ? "Hide" : "Show"}</span>
              </button>
            </div>

            <div className="card-body p-3 p-md-4">
              <form onSubmit={changePassword}>
                <div className="row g-3">
                  <div className="col-12">
                    <label
                      className="form-label fw-semibold text-body-secondary mb-1"
                      style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      Current Password
                    </label>
                    <input
                      type={showPasswords ? "text" : "password"}
                      className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      required
                      style={{ fontSize: "0.88rem" }}
                    />
                  </div>

                  <div className="col-12 col-sm-6">
                    <label
                      className="form-label fw-semibold text-body-secondary mb-1"
                      style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      New Password
                    </label>
                    <input
                      type={showPasswords ? "text" : "password"}
                      className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Min. 6 characters"
                      minLength="6"
                      required
                      style={{ fontSize: "0.88rem" }}
                    />
                  </div>

                  <div className="col-12 col-sm-6">
                    <label
                      className="form-label fw-semibold text-body-secondary mb-1"
                      style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      Confirm Password
                    </label>
                    <input
                      type={showPasswords ? "text" : "password"}
                      className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter new password"
                      minLength="6"
                      required
                      style={{ fontSize: "0.88rem" }}
                    />
                  </div>

                  <div className="col-12 pt-2">
                    <button
                      type="submit"
                      className="btn btn-primary d-flex align-items-center justify-content-center gap-2 shadow-sm rounded-3 px-4 py-2 w-100 fw-medium"
                      disabled={loading}
                      style={{ fontSize: "0.85rem" }}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm" role="status" />
                          <span>Updating Password...</span>
                        </>
                      ) : (
                        <span>Update Password</span>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Database Backup Card (Admin only) */}
        {user?.role === "Admin" && (
          <div className="col-12">
            <div className="card bg-body border shadow-sm rounded-4 overflow-hidden">
              <div className="card-header bg-body border-bottom py-3 px-3 px-md-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div className="d-flex align-items-center gap-2">
                  <span className="bg-success-subtle text-success p-2 rounded-3 d-flex align-items-center justify-content-center">
                    {databaseIcon}
                  </span>
                  <div>
                    <h6 className="fw-bold mb-0 text-body" style={{ fontSize: "0.95rem" }}>
                      Database Management
                    </h6>
                    <small className="text-body-secondary" style={{ fontSize: "0.78rem" }}>
                      Export a complete SQL snapshot of visitor logs, user accounts, and audit records
                    </small>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-success d-flex align-items-center gap-2 shadow-sm rounded-3 px-4 py-2 fw-medium"
                  onClick={downloadBackup}
                  disabled={backupLoading}
                  style={{ fontSize: "0.84rem" }}
                >
                  {backupLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" />
                      <span>Generating SQL Backup...</span>
                    </>
                  ) : (
                    <>
                      {downloadIcon}
                      <span>Download SQL Backup</span>
                    </>
                  )}
                </button>
              </div>

              <div className="card-body p-3 p-md-4">
                <div
                  className="p-3 bg-warning-subtle border border-warning-subtle rounded-3 d-flex align-items-center gap-2.5 text-warning-emphasis"
                  style={{ fontSize: "0.84rem" }}
                >
                  {shieldAlertIcon}
                  <span>
                    <strong>Security Notice:</strong> Downloaded backup files contain sensitive organizational and visitor data. Store exported SQL files in an encrypted, access-controlled location.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Settings;