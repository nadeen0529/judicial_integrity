import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import useLocalStorage from "./hooks/useLocalStorage.js";
import Impact from "./components/Impact.jsx";
import Solutions from "./components/Solutions.jsx";
import Types from "./pages/Types.jsx";
import Bribery from "./pages/Bribery.jsx";
import Misuse from "./pages/Misuse.jsx";
import FairTrials from "./pages/FairTrials.jsx";
import Resources from "./pages/Resources.jsx";
import Quiz from "./pages/Quiz.jsx";
import Accountability from "./pages/Accountability.jsx";
import Ethics from "./pages/Ethics.jsx";
import Transparency from "./pages/Transparency.jsx";
import CitizensRole from "./pages/CitizensRole.jsx";
import ReportingCorruption from "./pages/ReportingCorruption.jsx";
import WhistleblowerProtection from "./pages/WhistleblowerProtection.jsx";
import Login from "./pages/Login.jsx";
import News from "./pages/News.jsx";

function HomePage() {
  return (
    <>
      <section className="hero bg-blue-800 text-white p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
        <img src="/courthouse.jpg" alt="Courthouse" className="w-full md:w-1/2 rounded border" />
        <div className="hero-left space-y-3">
          <span className="badge bg-yellow-500 text-black text-xs font-bold p-1 rounded inline-block">
            Rule of Law & Civic Education
          </span>
          <h2 className="text-3xl font-bold">Justice Begins With Integrity</h2>
          <p className="text-sm">
            An independent, impartial, and honest judiciary is the cornerstone of every fair society.
            Explore how judicial integrity protects human rights, prevents corruption, and strengthens public trust in the courts.
          </p>
          <div className="hero-buttons flex gap-3 pt-2">
            <a href="#about" className="btn-gold bg-yellow-500 text-black font-bold p-2 rounded text-sm inline-block">
              Explore Judicial Integrity
            </a>
            <Link to="/impact" className="btn-white bg-white text-blue-900 font-bold p-2 rounded text-sm inline-block">
              Learn About Impact of Corruption
            </Link>
          </div>
        </div>
        <div className="hero-card bg-blue-900 p-4 rounded border border-blue-700 space-y-3">
          <div className="card-top flex justify-between items-center">
            <h3 className="font-bold text-yellow-400">15-Module Curriculum</h3>
            <span className="teams-badge bg-blue-600 text-xs p-1 rounded">5 Teams</span>
          </div>
          <p className="text-xs">
            Navigate our complete educational portal covering principles of justice and safeguards.
          </p>
          <div className="card-numbers flex justify-between border-t border-b border-blue-700 py-2 text-center">
            <div>
              <strong className="block text-lg text-yellow-400">15</strong>
              <span className="text-xs">Topic Pages</span>
            </div>
            <div>
              <strong className="block text-lg text-yellow-400">100%</strong>
              <span className="text-xs">Interactive Quiz</span>
            </div>
          </div>
          <Link to="/quiz" className="card-link text-yellow-400 text-xs font-bold block w-full text-right">
            Test Your Knowledge &rarr;
          </Link>
        </div>
      </section>

      <main id="about" className="p-8 max-w-5xl mx-auto space-y-8">
        <section className="about-section flex flex-col md:flex-row gap-6 items-center">
          <div className="about-text space-y-2">
            <span className="small-title text-xs font-bold text-yellow-600">WHAT IT MEANS</span>
            <h2 className="text-2xl font-bold">Understanding Judicial Integrity</h2>
            <p className="text-sm text-gray-600">
              Judicial integrity means that judges, court staff, and legal institutions act with honesty, impartiality, and independence in every decision.
            </p>
            <p className="text-sm text-gray-600">
              When courts uphold integrity, citizens know that disputes will be settled fairly and constitutional rights defended equally.
            </p>
          </div>
          <img src="/Judicial integrity.jpg" alt="Judicial integrity" className="w-full md:w-1/2 rounded shadow" />
        </section>

        <section className="principles space-y-4 text-center">
          <h2 className="text-2xl font-bold">Three Principles That Uphold Justice</h2>
          <p className="principles-intro text-sm text-gray-600">
            Judicial integrity is built on three important principles that ensure fairness for everyone.
          </p>
          <div className="principles-container flex flex-col md:flex-row gap-4 text-left">
            <div className="principle-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500 w-full cursor-pointer">
              <h3 className="font-bold text-lg mb-1">Independence</h3>
              <p className="text-xs text-gray-600">
                Judges must make decisions without political pressure or outside influence.
              </p>
            </div>
            <div className="principle-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500 w-full cursor-pointer">
              <h3 className="font-bold text-lg mb-1">Impartiality</h3>
              <p className="text-xs text-gray-600">
                All people must receive equal and fair treatment in court.
              </p>
            </div>
            <div className="principle-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500 w-full cursor-pointer">
              <h3 className="font-bold text-lg mb-1">Accountability</h3>
              <p className="text-xs text-gray-600">
                Judges and court institutions must be responsible for their actions.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
function App() {
  const [user, setUser] = useLocalStorage("studentUser", null);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    function handlePageClick(event) {
      const card = event.target.closest(".principle-card, .impact-card, .small-card");
      if (card) {
        const title = card.querySelector("h3").textContent;
        alert("You are exploring: " + title);
      }

      const button = event.target.closest("button, a");
      if (button) {
        setClickCount((prev) => prev + 1);
        console.log("Clicked: " + button.textContent);
      }
    }

    document.addEventListener("click", handlePageClick);
    return () => document.removeEventListener("click", handlePageClick);
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-gray-100 text-gray-800 min-h-screen flex flex-col justify-between">
        <div>
          <header className="bg-blue-900 text-white p-4 flex flex-wrap justify-between items-center gap-4">
            <Link to="/" className="logo-text">
              <h1 className="text-2xl font-bold text-yellow-400">Judicial Integrity</h1>
              <span className="text-xs text-gray-300">
                {user ? `Welcome, ${user.name}` : `Civic Education Portal (${clickCount} clicks)`}
              </span>
            </Link>

            <nav className="flex flex-wrap items-center gap-3 text-xs md:text-sm">
              <Link to="/" className="hover:text-yellow-300">Home</Link>
              <Link to="/impact" className="hover:text-yellow-300">Impact</Link>
              <Link to="/solutions" className="hover:text-yellow-300">Solutions</Link>
              <Link to="/types" className="hover:text-yellow-300">Types</Link>
              <Link to="/bribery" className="hover:text-yellow-300">Bribery</Link>
              <Link to="/misuse" className="hover:text-yellow-300">Misuse</Link>
              <Link to="/fair-trials" className="hover:text-yellow-300">Fair Trials</Link>
              <Link to="/resources" className="hover:text-yellow-300">Resources</Link>
              <Link to="/ethics" className="hover:text-yellow-300">Ethics</Link>
              <Link to="/transparency" className="hover:text-yellow-300">Transparency</Link>
              <Link to="/accountability" className="hover:text-yellow-300">Accountability</Link>
              <Link to="/reporting" className="hover:text-yellow-300">Reporting</Link>
              <Link to="/citizens-role" className="hover:text-yellow-300">Citizens&apos; Role</Link>
              <Link to="/whistleblower" className="hover:text-yellow-300">Whistleblower</Link>
              <Link to="/news" className="hover:text-yellow-300">News</Link>
              <Link to="/quiz" className="bg-yellow-500 text-black font-bold px-3 py-1 rounded">
                Quiz
              </Link>
              {user ? (
                <button
                  onClick={() => setUser(null)}
                  className="bg-red-600 text-white px-2 py-1 rounded text-xs"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" className="border border-yellow-400 text-yellow-400 px-2 py-1 rounded text-xs">
                  Login
                </Link>
              )}
            </nav>
          </header>

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/types" element={<Types />} />
            <Route path="/bribery" element={<Bribery />} />
            <Route path="/misuse" element={<Misuse />} />
            <Route path="/fair-trials" element={<FairTrials />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/ethics" element={<Ethics />} />
            <Route path="/transparency" element={<Transparency />} />
            <Route path="/accountability" element={<Accountability />} />
            <Route path="/reporting" element={<ReportingCorruption />} />
            <Route path="/citizens-role" element={<CitizensRole />} />
            <Route path="/whistleblower" element={<WhistleblowerProtection />} />
            <Route path="/news" element={<News />} />
            <Route path="/login" element={<Login onLogin={setUser} />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </div>

        <footer className="bg-blue-900 text-white p-6 text-center mt-8">
          <h3 className="text-lg font-bold text-yellow-400">Judicial Integrity</h3>
          <p className="text-xs text-gray-300 mt-2">
            A 15-page University Web 1 Civic Education Project created by Nadeen, Noor, Roaa, Nora, and Raneem.
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
