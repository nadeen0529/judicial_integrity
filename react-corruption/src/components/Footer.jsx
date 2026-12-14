import { Link } from "react-router-dom";

function Footer() {
  const linkStyle =
    "text-white/80 no-underline transition-colors hover:text-[#d4b77b]";

  const headingStyle =
    "mb-4 font-serif text-base font-bold text-white";

  return (
    <footer className="w-full bg-[#193456] text-white">

      <div className="grid grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">

        <div>
          <h3 className="mb-2 font-serif text-xl font-bold">
            <span className="text-[#d4b77b]">⚖</span>
            {" "}Judicial Integrity
          </h3>

          <p className="mb-3 text-sm text-white/80">
            Civic Education Portal
          </p>

          <p className="text-sm leading-relaxed text-white/80">
            Promoting justice, transparency
            and accountability.
          </p>
        </div>

        <div>
          <h4 className={headingStyle}>
            Foundations & Corruption
          </h4>

          <div className="space-y-2 text-sm text-white/80">

            <p>
              <Link to="/" className={linkStyle}>
                Home
              </Link>
            </p>

            <p>Impact</p>

            <p>Solutions</p>

            <p>
              <Link to="/types" className={linkStyle}>
                Types of Corruption
              </Link>
            </p>

            <p>
              <Link to="/bribery" className={linkStyle}>
                Bribery
              </Link>
            </p>

            <p>
              <Link to="/misuse" className={linkStyle}>
                Misuse of Power
              </Link>
            </p>

            <p>
              <Link to="/political" className={linkStyle}>
                Political Interference
              </Link>
            </p>

            <p>
              <Link to="/nepotism" className={linkStyle}>
                Nepotism & Favoritism
              </Link>
            </p>

            <p>
              <Link to="/manipulation" className={linkStyle}>
                Case Manipulation
              </Link>
            </p>

          </div>
        </div>

        <div>
          <h4 className={headingStyle}>
            Justice & Pillars
          </h4>

          <div className="space-y-2 text-sm text-white/80">
            <p>Fair Trials</p>
            <p>Ethics</p>
            <p>Transparency</p>
            <p>Accountability</p>
            <p>Resources</p>
          </div>
        </div>

        <div>
          <h4 className={headingStyle}>
            Civic Action & Quiz
          </h4>

          <div className="space-y-2 text-sm text-white/80">

            <p>
              <Link to="/report" className={linkStyle}>
                Reporting Corruption
              </Link>
            </p>

            <p>Citizen Role</p>
            <p>Whistleblower Protection</p>
            <p>Interactive Quiz</p>

          </div>
        </div>

      </div>

      <div className="border-t border-white/20 px-6 py-4 text-center text-xs text-white/70">
        Judicial Integrity Educational Portal
        | Student Team Project
      </div>

    </footer>
  );
}

export default Footer;
