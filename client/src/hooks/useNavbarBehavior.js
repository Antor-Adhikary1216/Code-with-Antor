import { useEffect, useState } from "react";

export default function useNavbarBehavior() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollState, setScrollState] = useState({
    isCondensed: false,
    progress: 0,
  });

  useEffect(() => {
    function updateNavbar() {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

      setScrollState({
        isCondensed: window.scrollY > 28,
        progress: Math.min(progress, 1),
      });
    }

    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  return {
    isMenuOpen,
    scrollState,
    closeMenu: () => setIsMenuOpen(false),
    toggleMenu: () => setIsMenuOpen((current) => !current),
  };
}
