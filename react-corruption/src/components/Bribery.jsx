import { Link } from "react-router-dom";

function Bribery() {
  const cards = [
    {
      title: "Paying for Favorable Verdicts",
      description: "A litigant secretly offers money or property through an intermediary to sway a judge's decision or sentencing.",
    },
    {
      title: 'Informal "Speed" Payments',
      description: "Court clerks demand unofficial fees to schedule hearings, stamp documents, or locate case files.",
    },
    {
      title: "Manipulating Bail or Appeals",
      description: "Payments are used to secure improper bail release or to block an opponent's right to appeal.",
    },
    {
      title: "Bribing Expert Witnesses",
      description: "Forensic or financial experts are paid to falsify technical reports submitted as courtroom evidence.",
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
            Judicial Bribery
          </h1>

          <p className="text-base leading-relaxed text-[#444444]">
            Bribery occurs when money, gifts, or personal
            favors are offered or accepted to buy a
            favorable court ruling, speed up paperwork,
            or hide evidence.
          </p>
        </div>

        <img
          src="/bribery.jpg"
          alt="Judicial Bribery"
          className="h-64 w-full rounded-xl object-cover md:h-72"
        />

      </section>

      <section className="px-6 py-10 md:px-12">

        <h2 className="mb-6 font-serif text-2xl font-bold text-[#193456] md:text-3xl">
          How Bribery Occurs in Judicial Systems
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
            Why Bribery Is So Harmful
          </h3>

          <p className="text-sm leading-relaxed text-[#444444]">
            Bribery undermines public trust, denies
            equal access to justice, and allows
            unfair court decisions.
          </p>

        </div>

        <div className="rounded-xl border border-[#c5d9c8] bg-[#eaf3eb] p-6">

          <h3 className="mb-3 font-serif text-xl font-bold text-[#356341]">
            How Bribery Can Be Prevented
          </h3>

          <p className="text-sm leading-relaxed text-[#444444]">
            Transparent court procedures, strict
            penalties, independent oversight, and
            secure reporting systems can help
            prevent judicial bribery.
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

export default Bribery;
