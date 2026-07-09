import { ArrowUpRight, LogOut, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

export default function DesktopActions({ user, logout }) {
  return (
    <div className="hidden items-center justify-self-end md:flex">
      {user ? (
        <>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-4 text-xs font-bold text-white/55 hover:text-white"
          >
            <UserRound size={15} />
            Dashboard
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex h-10 w-10 items-center justify-center border-l border-white/10 text-white/45 hover:text-coral-500"
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </button>
        </>
      ) : (
        <Link
          to="/login"
          className="px-4 text-xs font-bold text-white/55 hover:text-white"
        >
          Sign in
        </Link>
      )}
      <Link
        to="/contact"
        className="ml-2 inline-flex items-center gap-2 bg-acid-400 px-4 py-3 text-xs font-extrabold text-ink-950 hover:bg-white"
      >
        Start a project
        <ArrowUpRight size={15} />
      </Link>
    </div>
  );
}
