import { useState } from "react";

function Solutions() {
  const [selectedTopic, setSelectedTopic] = useState("");
  const [quizAnswer, setQuizAnswer] = useState(null);

  function handleCardClick(title) {
    setSelectedTopic(title);
  }

  return (
    <main className="p-8 max-w-5xl mx-auto space-y-8">
      <section className="hero-impact bg-blue-800 text-white p-8 flex flex-col md:flex-row gap-6 items-center justify-between rounded">
        <div className="hero-impact-left space-y-3">
          <span className="badge bg-yellow-500 text-black text-xs font-bold p-1 rounded inline-block">
            Preventive Reforms
          </span>
          <h2 className="text-3xl font-bold">Solutions for Protecting Judicial Integrity</h2>
          <p className="text-sm">
            Preventing judicial corruption requires clear rules, independent institutions, and open technology.
          </p>
        </div>
        <div className="hero-impact-img w-full md:w-1/3">
          <img src="/pot3.png" alt="Courtroom" className="rounded border w-full h-40 object-cover" />
        </div>
      </section>

      {selectedTopic && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-900 p-4 rounded flex justify-between items-center">
          <p className="text-sm font-bold">You are exploring: {selectedTopic}</p>
          <button
            onClick={() => setSelectedTopic("")}
            className="text-xs underline font-bold"
          >
            Close
          </button>
        </div>
      )}

      <section className="principles space-y-4 text-center">
        <h2 className="text-2xl font-bold">Six Key Safeguards</h2>
        <p className="principles-intro text-sm text-gray-600">
          Click on any card to explore how strong systems protect justice.
        </p>
        <div className="cards-grid grid md:grid-cols-3 gap-4 text-left">
          <div
            onClick={() => handleCardClick("Transparency")}
            className="impact-card bg-white p-4 border border-gray-300 hover:border-yellow-500 cursor-pointer rounded border-t-4 border-t-yellow-500"
          >
            <h3 className="font-bold text-lg mb-1">Transparency</h3>
            <p className="text-xs text-gray-600">Publishing court schedules and rulings reduces hidden influence.</p>
          </div>
          <div
            onClick={() => handleCardClick("Accountability")}
            className="impact-card bg-white p-4 border border-gray-300 hover:border-yellow-500 cursor-pointer rounded border-t-4 border-t-yellow-500"
          >
            <h3 className="font-bold text-lg mb-1">Accountability</h3>
            <p className="text-xs text-gray-600">Independent councils investigate complaints fairly.</p>
          </div>
          <div
            onClick={() => handleCardClick("Judicial Independence")}
            className="impact-card bg-white p-4 border border-gray-300 hover:border-yellow-500 cursor-pointer rounded border-t-4 border-t-yellow-500"
          >
            <h3 className="font-bold text-lg mb-1">Judicial Independence</h3>
            <p className="text-xs text-gray-600">Merit-based appointments shield judges from interference.</p>
          </div>
          <div
            onClick={() => handleCardClick("Ethical Standards")}
            className="impact-card bg-white p-4 border border-gray-300 hover:border-yellow-500 cursor-pointer rounded border-t-4 border-t-yellow-500"
          >
            <h3 className="font-bold text-lg mb-1">Ethical Standards</h3>
            <p className="text-xs text-gray-600">Clear codes of conduct guide impartiality and behavior.</p>
          </div>
          <div
            onClick={() => handleCardClick("Public Awareness")}
            className="impact-card bg-white p-4 border border-gray-300 hover:border-yellow-500 cursor-pointer rounded border-t-4 border-t-yellow-500"
          >
            <h3 className="font-bold text-lg mb-1">Public Awareness</h3>
            <p className="text-xs text-gray-600">Civic education empowers citizens to demand honest courts.</p>
          </div>
          <div
            onClick={() => handleCardClick("Reporting Misconduct")}
            className="impact-card bg-white p-4 border border-gray-300 hover:border-yellow-500 cursor-pointer rounded border-t-4 border-t-yellow-500"
          >
            <h3 className="font-bold text-lg mb-1">Reporting Misconduct</h3>
            <p className="text-xs text-gray-600">Confidential reporting channels allow citizens to flag abuses safely.</p>
          </div>
        </div>
      </section>

      <section className="about-section bg-white p-6 rounded border space-y-3">
        <div className="about-text space-y-3">
          <span className="small-title text-xs font-bold text-yellow-600">EDUCATION & PREVENTION</span>
          <h2 className="text-2xl font-bold">Practical Recommendations for Modern Courts</h2>
          <p className="text-sm text-gray-600">
            Ethics training and digital payment portals eliminate opportunities for bribery.
          </p>
          <div className="two-cards flex gap-3">
            <div
              onClick={() => handleCardClick("Randomized Assignment")}
              className="small-card bg-gray-50 p-3 border hover:border-yellow-500 cursor-pointer rounded w-1/2"
            >
              <h3 className="font-bold text-sm">Randomized Assignment</h3>
              <p className="text-xs text-gray-600">Automated systems ensure no official steers cases to specific judges.</p>
            </div>
            <div
              onClick={() => handleCardClick("Online Fee Portals")}
              className="small-card bg-gray-50 p-3 border hover:border-yellow-500 cursor-pointer rounded w-1/2"
            >
              <h3 className="font-bold text-sm">Online Fee Portals</h3>
              <p className="text-xs text-gray-600">Published fee schedules stop informal cash payments.</p>
            </div>
          </div>
          <div className="callout-box bg-blue-900 text-white p-4 rounded flex justify-between items-center gap-2">
            <div>
              <h3 className="font-bold text-yellow-400 text-sm">Whistleblower Safeguards</h3>
              <p className="text-xs">Solutions work best when people can speak up safely.</p>
            </div>
            <button
              onClick={() => handleCardClick("Whistleblower Safeguards")}
              className="btn-gold bg-yellow-500 text-black font-bold p-2 rounded text-xs inline-block"
            >
              Explore Protection
            </button>
          </div>
        </div>
      </section>

      <section className="bg-blue-900 text-white p-6 rounded space-y-4">
        <h3 className="text-xl font-bold text-yellow-400">Quick Knowledge Check</h3>
        <p className="text-sm">Which system prevents officials from steering court cases to specific judges?</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setQuizAnswer("wrong")}
            className="bg-blue-800 hover:bg-blue-700 p-2 rounded text-xs text-left border border-blue-600"
          >
            A) Manual paper selection
          </button>
          <button
            onClick={() => setQuizAnswer("correct")}
            className="bg-blue-800 hover:bg-blue-700 p-2 rounded text-xs text-left border border-blue-600"
          >
            B) Randomized automated case assignment
          </button>
          <button
            onClick={() => setQuizAnswer("wrong")}
            className="bg-blue-800 hover:bg-blue-700 p-2 rounded text-xs text-left border border-blue-600"
          >
            C) Informal cash payments
          </button>
        </div>

        {quizAnswer === "correct" && (
          <p className="text-green-400 text-sm font-bold">Correct! Automated assignment ensures impartiality.</p>
        )}
        {quizAnswer === "wrong" && (
          <p className="text-red-400 text-sm font-bold">Incorrect. Try again!</p>
        )}
      </section>
    </main>
  );
}

export default Solutions;
