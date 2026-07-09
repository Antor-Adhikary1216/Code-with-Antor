import { Link } from "react-router-dom";
import logo from "../../assets/antor-mark.svg";
import { SITE_NAME } from "../../utils/constants";

export default function NavbarBrand({ onClick }) {
  return (
    <Link
      to="/"
      className="flex w-fit items-center gap-3"
      aria-label="Home"
      onClick={onClick}
    >
      <img src={logo} alt="" className="h-9 w-9" />
      <span className="leading-none">
        <span className="block text-sm font-extrabold tracking-[-0.04em]">
          {SITE_NAME}
        </span>
        <span className="mt-1 block text-[0.55rem] font-bold tracking-[0.22em] text-white/35 uppercase">
          Digital developer
        </span>
      </span>
    </Link>
  );
}
