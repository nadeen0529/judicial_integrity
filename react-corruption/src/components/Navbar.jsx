import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const corruptionLinks = [
    { title: "Types of Corruption", path: "/types" },
    { title: "Judicial Bribery", path: "/bribery" },
    { title: "Misuse of Power", path: "/misuse" },
    { title: "Political Interference", path: "/political" },
    { title: "Nepotism & Favoritism", path: "/nepotism" },
    { title: "Case Manipulation", path: "/manipulation" },
    { title: "Recognize & Report", path: "/report" },
  ];

  return (
    <nav className="relative z-50 flex w-full flex-col items-center justify-between gap-5 bg-[#193456] px-6 py-4 text-white lg:flex-row lg:px-12">

      <Link
        to="/"
        className="flex items-center gap-3 text-white no-underline"
      >
        <span className="text-3xl text-[#d4b77b]">
          ⚖
        </span>

        <div className="flex flex-col">
          <strong className="font-serif text-xl font-bold">
            Judicial Integrity
          </strong>

          <small className="text-xs text-white/75">
            Civic Education Portal
          </small>
        </div>
      </Link>

      <div className="flex flex-wrap items-center justify-center gap-5 text-sm font-medium">

        <Link
          to="/"
          className="text-white no-underline transition-colors hover:text-[#d4b77b]"
        >
          Home
        </Link>

        <span>Foundations</span>

        <div className="relative">

          <button
            type="button"
            onClick={() => setOpen(!open)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
            aria-expanded={open}
            className="cursor-pointer text-white transition-colors hover:text-[#d4b77b]"
          >
            Corruption {open ? "▴" : "▾"}
          </button>

          {open && (
            <div className="absolute left-0 top-full z-50 mt-3 w-60 max-w-[80vw] overflow-hidden rounded-lg border border-gray-200 bg-white py-2 shadow-xl">

              {corruptionLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-sm text-[#193456] no-underline transition-colors hover:bg-[#eee6ce]"
                >
                  {item.title}
                </Link>
              ))}

            </div>
          )}

        </div>

        <span>Pillars</span>

        <span>Action</span>

        <span>Resources</span>

        <span className="rounded-lg bg-[#d4b77b] px-4 py-2 font-semibold text-[#193456]">
          Quiz
        </span>

      </div>

    </nav>
  );
}

export default Navbar;


