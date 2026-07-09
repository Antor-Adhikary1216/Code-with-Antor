import { Menu, X } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import useNavbarBehavior from "../../hooks/useNavbarBehavior";
import Container from "../common/Container";
import DesktopActions from "./DesktopActions";
import DesktopNavigation from "./DesktopNavigation";
import MobileNavigation from "./MobileNavigation";
import NavbarBrand from "./NavbarBrand";

export default function Navbar() {
  const { user, logout } = useAuth();
  const {
    isMenuOpen,
    scrollState,
    closeMenu,
    toggleMenu,
  } = useNavbarBehavior();

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b text-white transition-all duration-300 ${
          scrollState.isCondensed
            ? "border-white/10 bg-ink-950/90 backdrop-blur-xl"
            : "border-white/5 bg-ink-950"
        }`}
      >
        <Container
          className={`grid grid-cols-[1fr_auto] items-center transition-all duration-300 md:grid-cols-[1fr_auto_1fr] ${
            scrollState.isCondensed ? "h-17" : "h-21"
          }`}
        >
          <NavbarBrand onClick={closeMenu} />
          <DesktopNavigation />
          <DesktopActions user={user} logout={logout} />
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center justify-self-end border border-white/15 text-white hover:border-acid-400 hover:text-acid-400 md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </Container>
        <span
          className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-acid-400 transition-transform duration-150"
          style={{ transform: `scaleX(${scrollState.progress})` }}
          aria-hidden="true"
        />
      </header>

      <MobileNavigation
        isOpen={isMenuOpen}
        user={user}
        logout={logout}
        onClose={closeMenu}
      />
    </>
  );
}
