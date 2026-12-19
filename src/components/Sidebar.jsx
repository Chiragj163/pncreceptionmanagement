import React from "react";

function Sidebar({
  activePage,
  setActivePage,
  onLogout,
  user,
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen
}) {
  const toggleSidebar = (e) => {
    e?.stopPropagation();
    setIsCollapsed((prev) => !prev);
  };

  const handleNavClick = (pageName) => {
    setActivePage(pageName);
    if (setIsMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  const mainMenuItems = [
    {
      name: "Dashboard",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      )
    },
    {
      name: "New Visitor",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <line x1="19" y1="8" x2="19" y2="14" />
          <line x1="16" y1="11" x2="22" y2="11" />
        </svg>
      )
    },
    {
      name: "Visitors",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    },
    {
      name: "History",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      )
    },
    {
      name: "Reports",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      )
    }
  ];

  if (user?.role === "Admin") {
    mainMenuItems.push({
      name: "User Management",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="8.5" cy="7" r="4" />
          <polyline points="17 11 19 13 23 9" />
        </svg>
      )
    });
  }

  const settingsIcon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );

  const logoutIcon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );

  const collapseIcon = (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: isCollapsed ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.25s ease"
      }}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <path d="M16 15l-3-3 3-3" />
    </svg>
  );

  const closeIcon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );

  // On mobile, always show full labels inside the drawer
  const showCompact = isCollapsed && !isMobileOpen;

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-lg-none"
          style={{ zIndex: 1030 }}
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={`d-flex flex-column bg-body border-end position-fixed top-0 start-0 vh-100 p-3 sidebar-responsive ${
          isMobileOpen ? "mobile-open" : ""
        }`}
        style={{
          width: showCompact ? "72px" : "260px",
          transition: "width 0.25s ease-in-out, transform 0.25s ease-in-out",
          zIndex: 1040
        }}
      >
        {/* Top Brand & Collapse/Close Controls */}
        <div
          className={`d-flex align-items-center mb-3 ${
            showCompact ? "justify-content-center" : "justify-content-between px-1"
          }`}
        >
          {showCompact ? (
            <button
              type="button"
              onClick={toggleSidebar}
              className="btn p-0 border-0 bg-transparent"
              title="Expand Sidebar"
            >
              <img
                src="/reception/images.svg"
                alt="Logo"
                className="rounded-3 object-fit-contain"
                style={{ width: "36px", height: "36px" }}
              />
            </button>
          ) : (
            <>
              <div className="d-flex align-items-center gap-3 overflow-hidden">
                <img
                  src="/reception/images.svg"
                  alt="Logo"
                  className="rounded-3 object-fit-contain flex-shrink-0"
                  style={{ width: "36px", height: "36px" }}
                />
                <div className="lh-sm text-truncate">
                  <h6 className="fw-bold mb-0 text-body text-truncate">Reception</h6>
                  <small className="text-body-secondary" style={{ fontSize: "0.75rem" }}>
                    Visitor Record
                  </small>
                </div>
              </div>

              {/* Desktop Collapse Button */}
              <button
                type="button"
                onClick={toggleSidebar}
                className="btn btn-sm bg-body-tertiary text-body-secondary border-0 p-2 d-none d-lg-flex align-items-center justify-content-center rounded-3"
                title="Collapse Sidebar"
                aria-label="Collapse Sidebar"
              >
                {collapseIcon}
              </button>

              {/* Mobile Close Button */}
              <button
                type="button"
                onClick={() => setIsMobileOpen(false)}
                className="btn btn-sm bg-body-tertiary text-body-secondary border-0 p-2 d-flex d-lg-none align-items-center justify-content-center rounded-3"
                aria-label="Close Menu"
              >
                {closeIcon}
              </button>
            </>
          )}
        </div>

        <hr className="my-2 opacity-25" />

        {/* Main Navigation */}
        <nav className="nav nav-pills flex-column gap-1 my-2 flex-grow-1 overflow-y-auto overflow-x-hidden">
          {mainMenuItems.map((item) => {
            const isActive = activePage === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => handleNavClick(item.name)}
                title={showCompact ? item.name : undefined}
                className={`btn text-start d-flex align-items-center border-0 rounded-3 sidebar-nav-btn ${
                  showCompact ? "justify-content-center px-0 py-2" : "gap-3 px-3 py-2"
                } ${
                  isActive
                    ? "btn-primary text-white shadow-sm fw-medium"
                    : "bg-transparent text-body-secondary"
                }`}
                style={{ fontSize: "0.9rem" }}
              >
                <span className={isActive ? "text-white d-flex" : "d-flex"}>
                  {item.icon}
                </span>
                {!showCompact && <span className="text-truncate">{item.name}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom Section: Settings & User Profile */}
        <div className="pt-2 border-top">
          <button
            type="button"
            onClick={() => handleNavClick("Settings")}
            title={showCompact ? "Settings" : undefined}
            className={`btn text-start d-flex align-items-center border-0 rounded-3 mb-2 w-100 sidebar-nav-btn ${
              showCompact ? "justify-content-center px-0 py-2" : "gap-3 px-3 py-2"
            } ${
              activePage === "Settings"
                ? "btn-primary text-white shadow-sm fw-medium"
                : "bg-transparent text-body-secondary"
            }`}
            style={{ fontSize: "0.9rem" }}
          >
            <span className={activePage === "Settings" ? "text-white d-flex" : "d-flex"}>
              {settingsIcon}
            </span>
            {!showCompact && <span className="text-truncate">Settings</span>}
          </button>

          {/* User Card & Logout */}
          <div
            className={`d-flex align-items-center rounded-3 bg-body-tertiary border mt-1 ${
              showCompact ? "flex-column gap-2 p-2" : "justify-content-between p-2"
            }`}
          >
            <div
              className="d-flex align-items-center gap-2 overflow-hidden"
              title={showCompact ? `${user?.fullName || "User"} (${user?.role || "Staff"})` : undefined}
            >
              <div
                className="rounded-circle bg-primary-subtle text-primary fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                style={{ width: "34px", height: "34px", fontSize: "0.85rem" }}
              >
                {user?.fullName ? user.fullName.charAt(0).toUpperCase() : "U"}
              </div>
              {!showCompact && (
                <div className="lh-1 text-truncate">
                  <div className="fw-semibold text-body text-truncate" style={{ fontSize: "0.85rem" }}>
                    {user?.fullName || "User"}
                  </div>
                  <small className="text-body-secondary" style={{ fontSize: "0.72rem" }}>
                    {user?.role || "Staff"}
                  </small>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="btn btn-sm text-body-secondary border-0 p-1 d-flex align-items-center justify-content-center"
              title="Logout"
              aria-label="Logout"
            >
              {logoutIcon}
            </button>
          </div>
        </div>
      </aside>

      {/* Responsive & Theme Hover Styles */}
      <style>{`
        .sidebar-nav-btn:not(.btn-primary):hover {
          background-color: var(--bs-tertiary-bg) !important;
          color: var(--bs-body-color) !important;
        }
        @media (max-width: 991.98px) {
          .sidebar-responsive {
            transform: translateX(-100%);
          }
          .sidebar-responsive.mobile-open {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}

export default Sidebar;