import { NavLink } from "react-router-dom";
import { NAV_LINKS } from "../../utils/constants";

function navigationClass({ isActive }) {
  return `group relative flex h-full items-center px-3 text-[0.65rem] font-extrabold tracking-[0.12em] uppercase transition-colors ${
    isActive ? "text-white" : "text-white/45 hover:text-white"
  }`;
}

export default function DesktopNavigation() {
  return (
    <nav className="hidden h-full items-center md:flex" aria-label="Main">
      {NAV_LINKS.map((link) => (
        <NavLink key={link.to} to={link.to} className={navigationClass}>
          {({ isActive }) => (
            <>
              {link.label}
              <span
                className={`absolute inset-x-3 bottom-0 h-0.5 origin-left bg-acid-400 transition-transform duration-300 ${
                  isActive
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
