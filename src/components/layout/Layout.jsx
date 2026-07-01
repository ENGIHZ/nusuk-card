import { AnimatePresence } from "framer-motion";
import Navigation from "./Navigation";
import { navItems } from "../../lib/mockData";

/**
 * Top-level app shell. Wrap every page's content with <Layout> and pass
 * the active nav id so Navigation can highlight the right tab.
 *
 * <Layout activeId="home" onNavigate={setPage}>
 *   <PageContainer title="...">...</PageContainer>
 * </Layout>
 */
function Layout({ children, activeId, onNavigate }) {
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <Navigation navItems={navItems} activeId={activeId} onNavigate={onNavigate} />

      {/* Offset for fixed sidebar (desktop) and bottom tab bar (mobile) */}
      <main className="lg:pl-60 pb-28 lg:pb-10 min-h-[calc(100vh-4rem)]">
        <AnimatePresence mode="wait">{children}</AnimatePresence>
      </main>
    </div>
  );
}

export default Layout;
