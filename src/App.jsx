import { useState } from "react";
import Layout from "./components/layout/Layout";
import { ToastProvider } from "./components/ui/ToastProvider";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Journey from "./pages/Journey";
import CardPage from "./pages/CardPage";
import Alerts from "./pages/Alerts";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";

/**
 * Routing is intentionally just local state — this is a front-end-only
 * prototype with no backend, no auth, and no router dependency needed.
 *
 * "landing"  -> full-screen entry page, no nav chrome
 * "app"      -> main app shell (Layout), tab controlled by activeId
 */
const PAGES = {
  home: Home,
  journey: Journey,
  card: CardPage,
  alerts: Alerts,
  profile: Profile,
  admin: Admin,
};

export default function App() {
  const [route, setRoute] = useState("landing");
  const [activeId, setActiveId] = useState("home");

  function handleLogout() {
    setRoute("landing");
    setActiveId("home");
  }

  if (route === "landing") {
    return (
      <ToastProvider>
        <Landing
          onStart={() => {
            setActiveId("journey");
            setRoute("app");
          }}
        />
      </ToastProvider>
    );
  }

  const ActivePage = PAGES[activeId] ?? Home;

  return (
    <ToastProvider>
      <Layout activeId={activeId} onNavigate={setActiveId}>
        {activeId === "profile" ? (
          <Profile key="profile" onLogout={handleLogout} onOpenAdmin={() => setActiveId("admin")} />
        ) : (
          <ActivePage key={activeId} />
        )}
      </Layout>
    </ToastProvider>
  );
}
