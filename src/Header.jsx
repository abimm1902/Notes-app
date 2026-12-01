
import { NavLink, Link } from "react-router-dom";


function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ddd] bg-white px-4 py-[15px] md:px-[30px]">

      <h2 className="m-0">Notes App</h2>

      <nav className="flex items-center gap-5">

        <NavLink
          to="/"
          className={({ isActive }) =>
            `font-medium no-underline ${
              isActive ? "font-bold text-[#2563eb]" : "text-[#555]"
            }`
          }
          end
        >
          Home
        </NavLink>

        <NavLink
          to="/pinned"
          className={({ isActive }) =>
            `font-medium no-underline ${
              isActive ? "font-bold text-[#2563eb]" : "text-[#555]"
            }`
          }
        >
          Pinned
        </NavLink>

        <Link
          to="/new"
          className="rounded-md bg-[#2563eb] px-[15px] py-[9px] text-white no-underline"
        >
          + New Note
        </Link>

      </nav>

    </header>
  );
}

export default Header;
