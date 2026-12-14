function Impact({ onNavigate }) {
  return (
    <>
      <section className="hero-impact bg-blue-800 text-white p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="hero-impact-text space-y-3">
          <span className="badge bg-yellow-500 text-black text-xs font-bold p-1 rounded inline-block">
            Consequences of Misconduct
          </span>
          <h2 className="text-3xl font-bold">The Impact of Judicial Corruption</h2>
          <p className="text-sm">
            When courts are compromised by bribery or bias, damage reaches far beyond a single courtroom.
          </p>
        </div>
        <div className="hero-impact-img w-full md:w-1/3">
          <img src="/pot1.jpg" alt="Courthouse" className="rounded border w-full h-40 object-cover" />
        </div>
      </section>

      <main className="p-8 max-w-5xl mx-auto space-y-8">
        <section className="principles space-y-4 text-center">
          <h2 className="text-2xl font-bold">Six Major Consequences Across Society</h2>
          <p className="principles-intro text-sm text-gray-600">
            Judicial corruption undermines every institution that relies on fair law.
          </p>
          <div className="cards-grid grid md:grid-cols-3 gap-4 text-left">
            <div className="impact-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500">
              <h3 className="font-bold text-lg mb-1">Erosion of Public Trust</h3>
              <p className="text-xs text-gray-600">Citizens stop believing that courts will protect them fairly.</p>
            </div>
            <div className="impact-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500">
              <h3 className="font-bold text-lg mb-1">Violation of Citizens' Rights</h3>
              <p className="text-xs text-gray-600">Innocent individuals face wrongful detention or lost property.</p>
            </div>
            <div className="impact-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500">
              <h3 className="font-bold text-lg mb-1">Loss of Equality & Fairness</h3>
              <p className="text-xs text-gray-600">Wealthy or connected parties gain favorable outcomes unfairly.</p>
            </div>
            <div className="impact-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500">
              <h3 className="font-bold text-lg mb-1">Social Instability</h3>
              <p className="text-xs text-gray-600">Unresolved grievances deepen social division and weaken community respect.</p>
            </div>
            <div className="impact-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500">
              <h3 className="font-bold text-lg mb-1">Economic Harm</h3>
              <p className="text-xs text-gray-600">Businesses hesitate to invest where contracts cannot be reliably enforced.</p>
            </div>
            <div className="impact-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500">
              <h3 className="font-bold text-lg mb-1">Weakened Court Credibility</h3>
              <p className="text-xs text-gray-600">Even honest judges suffer when corrupt actors tarnish reputations.</p>
            </div>
          </div>
        </section>

        <section className="about-section flex flex-col md:flex-row gap-6 items-center bg-white p-6 rounded border">
          <img src="/pot2.jpg" alt="Judicial integrity" className="w-full md:w-1/2 rounded" />
          <div className="about-text space-y-3">
            <span className="small-title text-xs font-bold text-yellow-600">EVERYDAY REALITY</span>
            <h2 className="text-2xl font-bold">How Corruption Affects Ordinary Citizens</h2>
            <div className="two-cards flex gap-3">
              <div className="small-card bg-gray-50 p-3 border rounded w-1/2">
                <h3 className="font-bold text-sm">Delayed Family Cases</h3>
                <p className="text-xs text-gray-600">Families face artificial delays unless illicit fees are paid.</p>
              </div>
              <div className="small-card bg-gray-50 p-3 border rounded w-1/2">
                <h3 className="font-bold text-sm">Unfair Business Disputes</h3>
                <p className="text-xs text-gray-600">Small shop owners lose disputes to larger competitors who bribe officials.</p>
              </div>
            </div>
            <div className="callout-box bg-blue-900 text-white p-4 rounded flex justify-between items-center gap-2">
              <div>
                <h3 className="font-bold text-yellow-400 text-sm">Why Judicial Integrity Matters</h3>
                <p className="text-xs">Protecting integrity restores equal protection for all.</p>
              </div>
              <button
                onClick={() => onNavigate("solutions")}
                className="btn-gold bg-yellow-500 text-black font-bold p-2 rounded text-xs inline-block"
              >
                Explore Solutions
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Impact;
