import { Link } from "react-router-dom";

export default function WhistleblowerProtection() {
  return (
    <div className="bg-gray-100 text-gray-800">
      <section className="bg-stone-50 px-4 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row">
          <div className="space-y-3 md:w-1/2">
            <span className="inline-block rounded bg-green-100 px-2 py-1 text-xs font-bold text-green-900">
              Safety &amp; Confidentiality
            </span>
            <h2 className="font-serif text-4xl font-bold leading-tight text-blue-900">
              Whistleblower Protection
            </h2>
            <p className="text-sm leading-6 text-gray-700">
              Whistleblowers are court staff, legal professionals, or citizens who report corruption in good faith. Protecting them is essential to uncovering hidden misconduct.
            </p>
          </div>

          <div className="w-full md:w-1/2">
            <img
              src="/whistleblower.png"
              alt="Whistleblower in a law office"
              className="h-64 w-full rounded-lg object-cover md:h-72"
            />
          </div>
        </div>
      </section>

      <section className="bg-gray-100 px-4 py-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <article className="impact-card rounded-xl border border-gray-200 bg-white p-4 cursor-pointer">
            <h3 className="font-serif text-lg font-bold text-blue-900">Why They Matter</h3>
            <p className="mt-2 text-sm leading-5 text-gray-700">
              Insiders are often the only witnesses to secret bribery or file tampering inside court offices.
            </p>
          </article>

          <article className="impact-card rounded-xl border border-gray-200 bg-white p-4 cursor-pointer">
            <h3 className="font-serif text-lg font-bold text-blue-900">Risks They Face</h3>
            <p className="mt-2 text-sm leading-5 text-gray-700">
              Without legal shields, whistleblowers risk demotion, job loss, harassment, or legal retaliation.
            </p>
          </article>

          <article className="impact-card rounded-xl border border-gray-200 bg-white p-4 cursor-pointer">
            <h3 className="font-serif text-lg font-bold text-blue-900">Safe Channels</h3>
            <p className="mt-2 text-sm leading-5 text-gray-700">
              Encrypted hotlines, identity protection, and anti-retaliation laws keep reporters safe.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 bg-white p-4 text-blue-900 transition-colors hover:bg-blue-900 hover:text-white">
            <h3 className="font-serif text-lg font-bold">Test Knowledge</h3>
            <p className="mt-2 text-sm leading-5">
              Take our interactive quiz covering all 15 pages.
            </p>
            <Link to="/quiz" className="mt-3 inline-block text-sm font-bold underline">
              Take the Integrity Quiz &rarr;
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}
