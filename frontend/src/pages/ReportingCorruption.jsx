import { Link } from "react-router-dom";

export default function ReportingCorruption() {
  return (
    <div className="bg-gray-100 text-gray-800 max-w-6xl mx-auto">
      <section className="bg-gray-100 p-8">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="space-y-3 md:w-1/2 md:max-w-xl">
            <span className="bg-blue-200 text-black text-xs font-bold p-1 rounded inline-block">
              Step-by-Step Guide
            </span>
            <h2 className="text-4xl font-serif font-bold text-blue-900 leading-tight">
              Reporting Judicial Corruption
            </h2>
            <p className="text-sm text-gray-700">
              When misconduct occurs, responsible reporting brings hidden abuses into the light and helps oversight bodies protect honest court operations.
            </p>
          </div>

          <div className="w-full md:w-1/2">
            <img
              src="/Reporting Judicial Corrupti.jpg"
              alt="Courthouse building"
              className="rounded-xl border w-full h-72 object-cover"
            />
          </div>
        </div>
      </section>

      <main className="px-6 py-8">
        <h2 className="text-2xl font-bold text-blue-900 text-left">
          Four Steps to Report Misconduct
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="impact-card rounded-lg border border-gray-200 bg-white p-6 shadow-sm cursor-pointer">
            <h3 className="text-xl font-bold text-blue-900">Document Facts</h3>
            <p className="mt-2 text-gray-700 text-sm">
              Record dates, case numbers, names, and specific incidents accurately without exaggeration.
            </p>
          </article>

          <article className="impact-card rounded-lg border border-gray-200 bg-white p-6 shadow-sm cursor-pointer">
            <h3 className="text-xl font-bold text-blue-900">Preserve Evidence</h3>
            <p className="mt-2 text-gray-700 text-sm">
              Keep copies of receipts, court notices, or correspondence that support your report.
            </p>
          </article>

          <article className="impact-card rounded-lg border border-gray-200 bg-white p-6 shadow-sm cursor-pointer">
            <h3 className="text-xl font-bold text-blue-900">Select Channel</h3>
            <p className="mt-2 text-gray-700 text-sm">
              Submit to a Judicial Council, Anti-Corruption Commission, or Ombudsman office.
            </p>
          </article>

          <article className="impact-card rounded-lg border border-gray-200 bg-white p-6 shadow-sm cursor-pointer">
            <h3 className="text-xl font-bold text-blue-900">Stay Confidential</h3>
            <p className="mt-2 text-gray-700 text-sm">
              Use protected whistleblower channels when retaliation or personal safety is a concern.
            </p>
          </article>
        </div>

        <div className="mt-6">
          <Link to="/citizens-role" className="font-bold text-blue-900 underline">
            Next: Citizens&apos; Role &rarr;
          </Link>
        </div>
      </main>
    </div>
  );
}
