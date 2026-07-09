import { ArrowUpRight, LogIn, LogOut } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { CONTACT_EMAIL, NAV_LINKS } from "../../utils/constants";

export default function MobileNavigation({
  isOpen,
  user,
  logout,
  onClose,
}) {
  return (
    <div
      className={`fixed inset-0 z-40 bg-acid-400 pt-24 transition-all duration-500 md:hidden ${
        isOpen
          ? "visible translate-y-0 opacity-100"
          : "invisible -translate-y-full opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <nav
        className="flex h-full flex-col overflow-y-auto px-6 pb-8"
        aria-label="Mobile"
      >
        <div className="flex-1 py-7">
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              tabIndex={isOpen ? 0 : -1}
              className="group flex items-baseline justify-between border-b border-ink-950/15 py-4 text-ink-950"
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`display-text text-5xl transition-transform group-hover:translate-x-2 ${
                      isActive ? "italic" : ""
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="font-mono text-[0.65rem] font-bold">
                    0{index + 1}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="grid gap-5 border-t border-ink-950/20 pt-6 sm:grid-cols-2 sm:items-end">
          <div>
            <p className="text-[0.6rem] font-extrabold tracking-[0.18em] uppercase opacity-50">
              Have a project in mind?
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-2 block text-sm font-extrabold"
              tabIndex={isOpen ? 0 : -1}
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <MobileAuthAction
            user={user}
            logout={logout}
            onClose={onClose}
            isOpen={isOpen}
          />
        </div>
      </nav>
    </div>
  );
}

function MobileAuthAction({ user, logout, onClose, isOpen }) {
  if (user) {
    return (
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        className="flex items-center justify-center gap-2 bg-ink-950 px-5 py-4 text-sm font-extrabold text-white"
        onClick={() => {
          logout();
          onClose();
        }}
      >
        <LogOut size={17} />
        Sign out
      </button>
    );
  }

  return (
    <Link
      to="/login"
      tabIndex={isOpen ? 0 : -1}
      onClick={onClose}
      className="flex items-center justify-center gap-2 bg-ink-950 px-5 py-4 text-sm font-extrabold text-white"
    >
      <LogIn size={17} />
      Sign in
      <ArrowUpRight size={16} />
    </Link>
  );
}
