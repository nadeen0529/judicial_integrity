import { Link } from "react-router-dom";

function Types() {
  const cards = [
    {
      icon: "💵",
      title: "1. Judicial Bribery",
      description: "Offering, giving, or accepting money, gifts, or favors to influence a verdict, bail decision, or court filing.",
      path: "/bribery",
    },
    {
      icon: "⚖️",
      title: "2. Misuse of Power",
      description: "Using judicial authority to retaliate against critics, favor allies, or issue orders outside legal boundaries.",
      path: "/misuse",
    },
    {
      icon: "🛡️",
      title: "3. Political Interference",
      description: "External pressure from government officials or powerful groups to alter rulings, transfer judges, or drop investigations.",
      path: "/political",
    },
    {
      icon: "👥",
      title: "4. Nepotism & Favoritism",
      description: "Assigning court positions, expert contracts, or favorable rulings based on family ties or personal friendships.",
      path: "/nepotism",
    },
    {
      icon: "📁",
      title: "5. Case Manipulation",
      description: "Deliberately losing court files, delaying hearings indefinitely, or altering official hearing transcripts.",
      path: "/manipulation",
    },
  ];

  return (
    <main className="w-full bg-[#f8f7f3]">

      <section className="grid grid-cols-1 items-center gap-10 border-b border-[#e5e5df] px-6 py-14 md:px-12 lg:grid-cols-[1.2fr_1fr]">

        <div>
          <span className="inline-block rounded-full bg-[#eee6ce] px-3 py-1 text-xs font-semibold text-[#78613a]">
            Recognizing Misconduct
          </span>

          <h1 className="my-5 font-serif text-4xl font-bold leading-tight text-[#193456] lg:text-5xl">
            Types of Judicial Corruption
          </h1>

          <p className="text-base leading-relaxed text-[#444444]">
            Judicial corruption is any improper influence
            on the impartiality of court proceedings
            or the misuse of judicial office for private,
            financial, or political gain.
          </p>
        </div>

        <img
          src="/court.jpg"
          alt="Judicial Court"
          className="h-64 w-full rounded-xl object-cover md:h-72"
        />

      </section>

      <section className="grid grid-cols-1 gap-5 px-6 py-10 md:grid-cols-2 md:px-12 lg:grid-cols-3">

        {cards.map((card) => (
          <Link
            key={card.path}
            to={card.path}
            className="block cursor-pointer rounded-xl border border-[#deded8] bg-white/50 p-6 no-underline transition-all duration-300 hover:-translate-y-1 hover:border-[#b59a65] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-[#b59a65]"
          >
            <span className="text-2xl">
              {card.icon}
            </span>

            <h2 className="my-3 font-serif text-xl font-bold text-[#193456]">
              {card.title}
            </h2>

            <p className="text-sm leading-relaxed text-[#444444]">
              {card.description}
            </p>
          </Link>
        ))}

        <Link
          to="/report"
          className="block cursor-pointer rounded-xl bg-[#193456] p-6 text-white no-underline transition-all duration-300 hover:-translate-y-1 hover:bg-[#29496b] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-[#b59a65]"
        >
          <h2 className="mb-3 font-serif text-xl font-bold text-white">
            Recognize & Report
          </h2>

          <p className="text-sm leading-relaxed text-white/90">
            Understanding these forms of misconduct
            helps citizens spot warning signs early
            and report them through proper channels.
          </p>
        </Link>

      </section>

    </main>
  );
}

export default Types;
