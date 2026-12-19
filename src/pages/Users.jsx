import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    username: "",
    password: "",
    full_name: "",
    role: "Receptionist"
  });

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiFetch("/api/users");
      if (!response) return;

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to load users");
      }

      setUsers(data.users || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await apiFetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response) return;

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to create user");
      }

      setMessage("User created successfully.");
      setForm({
        username: "",
        password: "",
        full_name: "",
        role: "Receptionist"
      });
      setShowForm(false);
      loadUsers();
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (user) => {
    const newStatus = user.status === "Active" ? "Inactive" : "Active";

    const confirmed = window.confirm(
      `Are you sure you want to make ${user.full_name} ${newStatus.toLowerCase()}?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const response = await apiFetch(`/api/users/${user.id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          status: newStatus
        })
      });

      if (!response) return;

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to update user");
      }

      setMessage("User status updated successfully.");
      loadUsers();
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    if (!matchesRole) return false;

    const query = search.toLowerCase();
    return (
      u.full_name?.toLowerCase().includes(query) ||
      u.username?.toLowerCase().includes(query) ||
      String(u.id).includes(query)
    );
  });

  // --- Inline SVGs ---
  const userPlusIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="16" y1="11" x2="22" y2="11" />
    </svg>
  );

  const closeIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );

  const searchIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

  const checkIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  const emptyUsersIcon = (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-body-secondary opacity-50">
      <path d="M17 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M9 21v-2a4 4 0 0 0-4-4H3a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="17" y1="11" x2="23" y2="11" />
    </svg>
  );

  return (
    <div className="w-100">
      {/* Alert Banners */}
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

      {/* Provision New User Collapsible Card */}
      {showForm && (
        <div className="card bg-body border shadow-sm rounded-4 mb-4 overflow-hidden w-100">
          <div className="card-header bg-body border-bottom py-2.5 px-3 px-md-4 d-flex justify-content-between align-items-center">
            <div>
              <h6 className="fw-bold text-body mb-0" style={{ fontSize: "0.92rem" }}>
                Provision New User Account
              </h6>
              <small className="text-body-secondary" style={{ fontSize: "0.78rem" }}>
                Assign login credentials and portal role permissions
              </small>
            </div>
            <button
              type="button"
              className="btn btn-sm bg-body-tertiary text-body-secondary border-0 p-1.5 rounded-2 d-flex align-items-center justify-content-center"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
            >
              {closeIcon}
            </button>
          </div>

          <div className="card-body p-3 p-md-4">
            <form onSubmit={handleCreateUser}>
              <div className="row g-3">
                {/* Full Name */}
                <div className="col-12 col-sm-6 col-lg-3">
                  <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                    value={form.full_name}
                    onChange={handleChange}
                    placeholder="e.g. Chirag Jain"
                    required
                    style={{ fontSize: "0.86rem" }}
                  />
                </div>

                {/* Username */}
                <div className="col-12 col-sm-6 col-lg-3">
                  <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    Username <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    name="username"
                    className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="e.g. cjain"
                    required
                    style={{ fontSize: "0.86rem" }}
                  />
                </div>

                {/* Password */}
                <div className="col-12 col-sm-6 col-lg-3">
                  <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    Password <span className="text-danger">*</span>
                  </label>
                  <input
                    type="password"
                    name="password"
                    className="form-control bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min. 6 characters"
                    minLength="6"
                    required
                    style={{ fontSize: "0.86rem" }}
                  />
                </div>

                {/* Role */}
                <div className="col-12 col-sm-6 col-lg-3">
                  <label className="form-label fw-semibold text-body-secondary mb-1" style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    Role <span className="text-danger">*</span>
                  </label>
                  <select
                    name="role"
                    className="form-select bg-body-tertiary text-body border-0 py-2 px-3 rounded-3 shadow-none"
                    value={form.role}
                    onChange={handleChange}
                    style={{ fontSize: "0.86rem" }}
                  >
                    <option value="Receptionist">Receptionist</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>

                {/* Form Actions */}
                <div className="col-12 d-flex flex-wrap align-items-center justify-content-end gap-2 pt-3 border-top mt-2">
                  <button
                    type="button"
                    className="btn btn-sm bg-body-tertiary text-body border px-3 py-2 rounded-3 fw-medium"
                    onClick={() => setShowForm(false)}
                    style={{ fontSize: "0.82rem" }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-sm btn-primary shadow-sm px-4 py-2 rounded-3 fw-medium d-flex align-items-center gap-2"
                    disabled={saving}
                    style={{ fontSize: "0.82rem" }}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" />
                        <span>Creating...</span>
                      </>
                    ) : (
                      <span>Create User</span>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Users Data Table Card */}
      <div className="card bg-body border shadow-sm rounded-4 overflow-hidden w-100">
        {/* Unified Toolbar Header */}
        <div className="card-header bg-body border-bottom-0 pt-3 pb-2 px-3 px-md-4">
          <div className="row g-2 align-items-center justify-content-between">
            {/* Search & Role Filter */}
            <div className="col-12 col-xl-7 d-flex flex-column flex-sm-row gap-2">
              <div className="input-group flex-grow-1">
                <span className="input-group-text bg-body-tertiary text-body-secondary border-0 ps-3">
                  {searchIcon}
                </span>
                <input
                  type="text"
                  className="form-control bg-body-tertiary text-body border-0 py-2 pe-3 shadow-none"
                  placeholder="Search by name, username, or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ fontSize: "0.86rem" }}
                />
              </div>

              <div className="btn-group bg-body-tertiary p-1 rounded-3 border flex-shrink-0" role="group">
                {["All", "Admin", "Receptionist"].map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setRoleFilter(role)}
                    className={`btn btn-sm rounded-2 px-3 py-1 fw-medium border-0 ${
                      roleFilter === role
                        ? "btn-primary text-white shadow-sm"
                        : "bg-transparent text-body-secondary"
                    }`}
                    style={{ fontSize: "0.8rem" }}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons: Refresh + Add User */}
            <div className="col-12 col-xl-auto d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn bg-body-tertiary text-body d-flex align-items-center gap-2 border rounded-3 px-3 py-2 fw-medium"
                onClick={loadUsers}
                disabled={loading}
                style={{ fontSize: "0.84rem" }}
              >
                <span className={loading ? "spin-animation d-flex" : "d-flex"}>{refreshIcon}</span>
                <span>Refresh</span>
              </button>

              <button
                type="button"
                className={`btn d-flex align-items-center gap-2 shadow-sm px-4 py-2 rounded-3 fw-medium ${
                  showForm ? "bg-body-tertiary border text-body" : "btn-primary"
                }`}
                onClick={() => {
                  setShowForm(!showForm);
                  setError("");
                  setMessage("");
                }}
                style={{ fontSize: "0.84rem" }}
              >
                {showForm ? (
                  <>
                    {closeIcon}
                    <span>Close Form</span>
                  </>
                ) : (
                  <>
                    {userPlusIcon}
                    <span>Add User</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="card-body p-0 mt-2">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
              <p className="mt-3 text-body-secondary" style={{ fontSize: "0.88rem" }}>
                Loading registered user accounts...
              </p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-5 px-3">
              <div className="mb-2">{emptyUsersIcon}</div>
              <h6 className="fw-semibold text-body mb-1">No users found</h6>
              <p className="text-body-secondary mb-0" style={{ fontSize: "0.84rem" }}>
                {search || roleFilter !== "All"
                  ? "No user accounts match your current search or role filter."
                  : 'Click "Add User" above to provision the first account.'}
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 w-100 users-fluid-table">
                <thead
                  className="bg-body-tertiary text-body-secondary"
                  style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
                >
                  <tr>
                    <th className="fw-semibold ps-4 py-3 border-bottom text-nowrap" style={{ width: "8%" }}>User ID</th>
                    <th className="fw-semibold py-3 border-bottom" style={{ width: "26%" }}>Full Name</th>
                    <th className="fw-semibold py-3 border-bottom" style={{ width: "18%" }}>Username</th>
                    <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "14%" }}>Role</th>
                    <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "12%" }}>Status</th>
                    <th className="fw-semibold py-3 border-bottom text-nowrap" style={{ width: "12%" }}>Created Date</th>
                    <th className="fw-semibold pe-4 py-3 border-bottom text-end text-nowrap" style={{ width: "10%" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td className="ps-4 py-2.5 text-body-secondary text-nowrap" style={{ fontSize: "0.84rem" }}>
                        #{user.id}
                      </td>
                      <td className="py-2.5">
                        <div className="d-flex align-items-center gap-2.5">
                          <div
                            className="rounded-circle bg-primary-subtle text-primary fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                            style={{ width: "32px", height: "32px", fontSize: "0.8rem" }}
                          >
                            {user.full_name ? user.full_name.charAt(0).toUpperCase() : "U"}
                          </div>
                          <span className="fw-semibold text-body text-break">{user.full_name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-body-secondary text-break">{user.username}</td>
                      <td className="py-2.5 text-nowrap">
                        {user.role === "Admin" ? (
                          <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 fw-medium">
                            Admin
                          </span>
                        ) : (
                          <span className="badge bg-info-subtle text-info-emphasis border border-info-subtle rounded-pill px-3 py-1 fw-medium">
                            Receptionist
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 text-nowrap">
                        {user.status === "Active" ? (
                          <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1 fw-medium">
                            ● Active
                          </span>
                        ) : (
                          <span className="badge bg-secondary-subtle text-body-secondary border border-secondary-subtle rounded-pill px-3 py-1 fw-medium">
                            Inactive
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 text-body-secondary text-nowrap" style={{ fontSize: "0.84rem" }}>
                        {formatDate(user.created_at)}
                      </td>
                      <td className="pe-4 py-2.5 text-end text-nowrap">
                        <button
                          type="button"
                          className={`btn btn-sm rounded-3 px-3 py-1 fw-medium ${
                            user.status === "Active"
                              ? "btn-outline-danger"
                              : "btn-outline-success"
                          }`}
                          onClick={() => handleStatusChange(user)}
                          style={{ fontSize: "0.78rem" }}
                        >
                          {user.status === "Active" ? "Deactivate" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .spin-animation {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        @media (min-width: 1200px) {
          .users-fluid-table th,
          .users-fluid-table td {
            padding-left: 1.25rem;
            padding-right: 1.25rem;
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

export default Users;