import { Link } from "react-router-dom";

function Misuse() {
  const cards = [
    {
      title: "Abuse of Authority",
      description: "Using judicial authority to intimidate individuals or violate their legal rights.",
    },
    {
      title: "Political Favoritism",
      description: "Making judicial decisions based on political interests rather than the law.",
    },
    {
      title: "Unfair Court Decisions",
      description: "Issuing biased rulings or ignoring evidence to benefit certain individuals.",
    },
    {
      title: "Obstruction of Justice",
      description: "Deliberately delaying proceedings or interfering with fair investigations.",
    },
  ];

  return (
    <main className="w-full bg-[#f8f7f3]">

      <section className="grid grid-cols-1 items-center gap-10 border-b border-[#e5e5df] px-6 py-14 md:px-12 lg:grid-cols-[1.2fr_1fr]">

        <div>
          <span className="inline-block rounded-full bg-[#eee6ce] px-3 py-1 text-xs font-semibold text-[#78613a]">
            Forms of Corruption
          </span>

          <h1 className="my-5 font-serif text-4xl font-bold leading-tight text-[#193456] lg:text-5xl">
            Misuse of Judicial Power
          </h1>

          <p className="text-base leading-relaxed text-[#444444]">
            Misuse of judicial power occurs when judges
            or court officials abuse their authority
            for personal, political, or financial interests
            instead of upholding justice.
          </p>
        </div>

        <img
          src="/misuse.jpg"
          alt="Misuse of Judicial Power"
          className="h-64 w-full rounded-xl object-cover md:h-72"
        />

      </section>

      <section className="px-6 py-10 md:px-12">

        <h2 className="mb-6 font-serif text-2xl font-bold text-[#193456] md:text-3xl">
          Common Forms of Misuse of Power
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-[#deded8] bg-white/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="mb-3 font-serif text-xl font-bold text-[#193456]">
                {card.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#444444]">
                {card.description}
              </p>
            </div>
          ))}

        </div>

      </section>

      <section className="grid grid-cols-1 gap-5 px-6 pb-10 md:grid-cols-2 md:px-12">

        <div className="rounded-xl border border-[#e6c5c5] bg-[#f9eaea] p-6">

          <h3 className="mb-3 font-serif text-xl font-bold text-[#922f2f]">
            Why Misuse of Power Is Harmful
          </h3>

          <p className="text-sm leading-relaxed text-[#444444]">
            It violates human rights, weakens judicial
            independence, and destroys public trust
            in the justice system.
          </p>

        </div>

        <div className="rounded-xl border border-[#c5d9c8] bg-[#eaf3eb] p-6">

          <h3 className="mb-3 font-serif text-xl font-bold text-[#356341]">
            How It Can Be Prevented
          </h3>

          <p className="text-sm leading-relaxed text-[#444444]">
            Independent oversight, judicial accountability,
            transparency, and strong ethical standards
            can help prevent abuse of power.
          </p>

        </div>

      </section>

      <div className="px-6 pb-10 md:px-12">

        <Link
          to="/types"
          className="inline-block rounded-lg bg-[#193456] px-6 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#29496b]"
        >
          ← Back to Types of Corruption
        </Link>

      </div>

    </main>
  );
}

export default Misuse;


