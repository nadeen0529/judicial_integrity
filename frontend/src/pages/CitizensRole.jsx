import { Link } from "react-router-dom";

export default function CitizensRole() {
  return (
    <div className="bg-gray-100 text-gray-800">
      <section className="relative flex min-h-96 items-center justify-start overflow-hidden px-6 py-12 text-white">
        <img
          src="/Citizens' Role.jpg"
          alt="Citizens' Role"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-950/70"></div>

        <div className="relative z-10 mr-auto max-w-2xl text-left">
          <span className="inline-block rounded bg-yellow-400 px-2 py-1 text-xs font-bold text-gray-900">
            Civic Empowerment
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold leading-tight">
            The Citizens&apos; Role in Protecting Justice
          </h2>
          <p className="mt-3 text-sm leading-6">
            Judicial integrity is not only the responsibility of judges—active, informed citizens sustain fairness by respecting the law and demanding accountability.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article className="impact-card rounded-xl border border-gray-200 bg-white p-5 cursor-pointer">
            <h3 className="mt-2 font-serif text-xl font-bold text-blue-900">Civic Awareness</h3>
            <p className="mt-3 text-sm leading-5 text-gray-700">
              Learning basic legal rights and court procedures so citizens recognize when due process is respected or violated.
            </p>
          </article>

          <article className="impact-card rounded-xl border border-gray-200 bg-white p-5 cursor-pointer">
            <h3 className="mt-2 font-serif text-xl font-bold text-blue-900">Respect for the Law</h3>
            <p className="mt-3 text-sm leading-5 text-gray-700">
              Refusing to offer bribes or seek special favors, even when facing slow paperwork or difficult disputes.
            </p>
          </article>

          <article className="impact-card rounded-xl border border-gray-200 bg-white p-5 cursor-pointer">
            <h3 className="mt-2 font-serif text-xl font-bold text-blue-900">Responsible Participation</h3>
            <p className="mt-2 text-sm leading-5 text-gray-700">
              Serving honestly as witnesses or jurors and engaging in university and community legal literacy programs.
            </p>
          </article>

          <article className="impact-card rounded-xl border border-gray-200 bg-white p-5 cursor-pointer">
            <h3 className="mt-2 font-serif text-xl font-bold text-blue-900">Supporting Transparency</h3>
            <p className="mt-2 text-sm leading-5 text-gray-700">
              Attending open court hearings and encouraging public access to court schedules and published rulings.
            </p>
          </article>

          <article className="impact-card rounded-xl border border-gray-200 bg-white p-5 cursor-pointer">
            <h3 className="mt-2 font-serif text-xl font-bold text-blue-900">Reporting Corruption</h3>
            <p className="mt-2 text-sm leading-5 text-gray-700">
              Using official reporting channels when witnessing solicitation of bribes or abuse of authority.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:bg-blue-100">
            <h3 className="font-serif text-xl font-bold text-blue-900">
              Protecting Fairness &amp; Justice
            </h3>
            <p className="mt-2 text-sm leading-5 text-gray-700">
              Every citizen who stands for honest rules strengthens the shield around everyone&apos;s rights.
            </p>
            <Link to="/whistleblower" className="mt-4 inline-block font-bold text-blue-900 underline">
              Next: Whistleblower Protection &rarr;
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}
