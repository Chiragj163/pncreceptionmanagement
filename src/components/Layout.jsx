import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

function Layout({
  activePage,
  headerTitle,
  onPageChange,
  onLogout,
  user,
  children
}) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="d-flex min-vh-100 position-relative bg-body-tertiary">
      {/* Responsive Collapsible Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={onPageChange}
        onLogout={onLogout}
        user={user}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div
        className="flex-grow-1 d-flex flex-column bg-body-tertiary main-content-wrapper min-vh-100"
        style={{
          "--sidebar-width": isSidebarCollapsed ? "72px" : "260px",
          minWidth: 0
        }}
      >
        <Header
          activePage={headerTitle || activePage}
          user={user}
          onOpenMobileMenu={() => setIsMobileOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="p-3 p-md-4 flex-grow-1">
          {children}
        </main>
      </div>

      {/* Desktop Sidebar Offset */}
      <style>{`
        @media (min-width: 992px) {
          .main-content-wrapper {
            margin-left: var(--sidebar-width);
            transition: margin-left 0.25s ease-in-out;
          }
        }
      `}</style>
    </div>
  );
}

export default Layout;