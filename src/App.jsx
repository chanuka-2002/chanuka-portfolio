
import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProjectsPage from "./pages/ProjectsPage";
import VolunteeringPage from "./pages/VolunteeringPage";

function App() {
  const [showTopButton, setShowTopButton] = useState(false);
  const location = useLocation();

  // Handle page and hash navigation
  useEffect(() => {
    if (location.hash) {
      const sectionId = decodeURIComponent(location.hash.slice(1));

      const timer = setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);

      return () => clearTimeout(timer);
    }

    // Scroll to top when navigating to a new page without a hash
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname, location.hash]);

  // Handle back-to-top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="bg-[#090d16] min-h-screen text-white">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/volunteering" element={<VolunteeringPage />} />
      </Routes>

      <button
        onClick={scrollToTop}
        aria-label="Back to top"
                    className={`fixed bottom-4 right-4 z-50 rounded-full p-3
                    bg-cyan-500 text-black shadow-lg
                    hover:bg-cyan-400 transition-all duration-300
                    sm:bottom-8 sm:right-8 ${showTopButton ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        <ArrowUp size={22} />
      </button>
    </main>
  );
}

export default App;
