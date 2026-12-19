import { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Users from "./pages/Users";
import VisitorDetails from "./pages/VisitorDetails";
import Dashboard from "./pages/Dashboard";
import NewVisitor from "./pages/NewVisitor";
import Visitors from "./pages/Visitors";
import History from "./pages/History";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import Settings from "./pages/Settings";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedVisitorId, setSelectedVisitorId] = useState(null);

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Apply saved theme on startup
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-bs-theme", savedTheme);
  }, []);

  const handlePageChange = (page) => {
    setSelectedVisitorId(null);
    setActivePage(page);
  };

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setSelectedVisitorId(null);
    setActivePage("Dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setSelectedVisitorId(null);
    setActivePage("Dashboard");
  };

  const renderPage = () => {
    if (selectedVisitorId) {
      return (
        <VisitorDetails
          visitorId={selectedVisitorId}
          onBack={() => setSelectedVisitorId(null)}
        />
      );
    }

    switch (activePage) {
      case "Dashboard":
        return (
          <Dashboard
            onViewVisitor={(id) => setSelectedVisitorId(id)}
          />
        );

      case "New Visitor":
        return (
          <NewVisitor
            onVisitorCreated={(id) => setSelectedVisitorId(id)}
          />
        );

      case "Visitors":
        return (
          <Visitors
            onViewVisitor={(id) => setSelectedVisitorId(id)}
            onNewVisitor={() => handlePageChange("New Visitor")}
          />
        );

      case "History":
        return <History />;

      case "Reports":
        return <Reports />;

      case "User Management":
        if (user?.role !== "Admin") {
          return <Dashboard />;
        }
        return <Users />;

      case "Settings":
        return <Settings user={user} />;

      default:
        return <Dashboard />;
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout
      activePage={activePage}
      headerTitle={selectedVisitorId ? "Visitor Details" : activePage}
      onPageChange={handlePageChange}
      onLogout={handleLogout}
      user={user}
    >
      {renderPage()}
    </Layout>
  );
}

export default App;