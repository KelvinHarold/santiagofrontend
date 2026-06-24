import React, { useState, useEffect } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile view on mount and window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setSidebarOpen(false); // Close sidebar on desktop by default
      }
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      {/* Header - Spans full width at the top */}
      <Header onToggleSidebar={toggleSidebar} />

      {/* Main layout container below header */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar - static on desktop, overlay on mobile */}
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

        {/* Page Content & Footer area */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <main className="flex-1 overflow-y-auto bg-gradient-to-br from-blue-50 via-white to-blue-50">
            {/* Content padding with responsive spacing */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
              {children}
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}