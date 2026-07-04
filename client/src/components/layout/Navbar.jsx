import { useState } from "react";
import { LogIn, LogOut, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/antor-mark.svg";
import useAuth from "../../hooks/useAuth";
import { NAV_LINKS, SITE_NAME } from "../../utils/constants";
import Container from "../common/Container";

function navigationClass({ isActive }) {
  return `rounded-full px-4 py-2 text-xs font-bold transition-colors hover:text-white ${
    isActive ? "bg-white/10 text-acid-400" : "text-white/60"
  }`;
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 -mb-22 pt-4">
      <Container>
        <div className="flex h-16 items-center justify-between rounded-full border border-white/10 bg-ink-950/88 px-3 shadow-2xl shadow-black/15 backdrop-blur-xl sm:px-5">
          <Link
            to="/"
            className="flex items-center gap-3 text-white"
            onClick={closeMenu}
          >
            <img src={logo} alt="" className="h-10 w-10 rounded-2xl" />
            <span className="hidden text-sm font-extrabold tracking-tight sm:block">
              {SITE_NAME}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={navigationClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <AuthAction user={user} logout={logout} />
          </div>

          <button
            type="button"
            className="rounded-full bg-white/10 p-2.5 text-white md:hidden"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {isMenuOpen && (
        <Container>
          <nav
            className="mt-2 flex flex-col gap-1 rounded-3xl border border-white/10 bg-ink-950 p-4 shadow-2xl md:hidden"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={navigationClass}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 border-t border-white/10 pt-3">
              <AuthAction user={user} logout={logout} onAction={closeMenu} />
            </div>
          </nav>
        </Container>
      )}
    </header>
  );
}

function AuthAction({ user, logout, onAction }) {
  if (user) {
    return (
      <button
        type="button"
        className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white/65 hover:text-acid-400"
        onClick={() => {
          logout();
          onAction?.();
        }}
      >
        <LogOut size={16} />
        Sign out
      </button>
    );
  }

  return (
    <Link
      to="/login"
      className="flex items-center gap-2 rounded-full bg-acid-400 px-4 py-2 text-xs font-extrabold text-ink-950 hover:bg-white"
      onClick={onAction}
    >
      <LogIn size={16} />
      Sign in
    </Link>
  );
}
