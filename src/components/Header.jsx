import React from "react";

function Header({ activePage, user, onOpenMobileMenu, theme, onToggleTheme }) {
  const userName = user?.fullName || "Receptionist";
  const userRole = user?.role || "Staff";
  const userInitial = user?.fullName
    ? user.fullName.charAt(0).toUpperCase()
    : "R";

  const isDark = theme === "dark";

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const menuIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );

  const calendarIcon = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );

  const sunIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );

  const moonIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );

  return (
    <header
      className="bg-body border-bottom px-3 px-md-4 py-3 sticky-top shadow-sm"
      style={{ zIndex: 1000 }}
    >
      <div className="d-flex align-items-center justify-content-between gap-2">
        {/* Left Section: Mobile Hamburger + Page Title & Date */}
        <div className="d-flex align-items-center gap-3 overflow-hidden">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="btn btn-sm bg-body-tertiary text-body border d-lg-none p-2 rounded-3 d-flex align-items-center justify-content-center"
            aria-label="Open menu"
          >
            {menuIcon}
          </button>

          <div className="text-truncate">
            <h5 className="fw-bold text-body mb-0 lh-1 text-truncate">
              {activePage || "Dashboard"}
            </h5>
            <div
              className="d-flex align-items-center gap-2 text-body-secondary mt-1"
              style={{ fontSize: "0.78rem" }}
            >
              <span className="d-flex align-items-center gap-1">
                {calendarIcon}
                <span>{formattedDate}</span>
              </span>
              <span className="d-none d-sm-inline">•</span>
              <span
                className="d-none d-sm-inline-flex align-items-center gap-1 badge bg-success-subtle text-success border border-success-subtle rounded-pill fw-medium px-2 py-0"
                style={{ fontSize: "0.68rem" }}
              >
                ● Online
              </span>
            </div>
          </div>
        </div>

        {/* Right Section: Theme Switch + User Profile Pill */}
        <div className="d-flex align-items-center gap-2 flex-shrink-0">
          {/* Theme Switch Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="btn bg-body-tertiary text-body border rounded-3 px-2 px-sm-3 py-2 d-flex align-items-center gap-2"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            style={{ fontSize: "0.82rem" }}
          >
            <span className={isDark ? "text-warning d-flex" : "text-primary d-flex"}>
              {isDark ? sunIcon : moonIcon}
            </span>
            <span className="d-none d-md-inline fw-medium">
              {isDark ? "Light" : "Dark"}
            </span>
          </button>

          {/* User Profile Pill */}
          <div className="d-flex align-items-center gap-2 px-2 py-1 rounded-3 bg-body-tertiary border">
            <div className="text-end lh-1 d-none d-sm-block ps-1">
              <div className="fw-semibold text-body" style={{ fontSize: "0.84rem" }}>
                {userName}
              </div>
              <small className="text-body-secondary" style={{ fontSize: "0.7rem" }}>
                {userRole}
              </small>
            </div>

            <div
              className="rounded-circle bg-primary-subtle text-primary fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ width: "34px", height: "34px", fontSize: "0.85rem" }}
            >
              {userInitial}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;