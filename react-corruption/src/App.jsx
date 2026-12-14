import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Types from "./components/Types";
import Bribery from "./components/Bribery";
import Misuse from "./components/Misuse";

function Details({ title, description }) {
  return (
    <main className="min-h-[60vh] bg-[#f8f7f3] px-6 py-16 md:px-12">

      <div className="mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-8">

        <h1 className="mb-6 font-serif text-4xl font-bold text-[#193456]">
          {title}
        </h1>

        <p className="mb-8 text-lg leading-relaxed text-gray-600">
          {description}
        </p>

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

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Types />} />

        <Route path="/types" element={<Types />} />

        <Route path="/bribery" element={<Bribery />} />

        <Route path="/misuse" element={<Misuse />} />

        <Route
          path="/political"
          element={
            <Details
              title="Political Interference"
              description="Political interference occurs when government officials or powerful groups influence judicial decisions and undermine judicial independence."
            />
          }
        />

        <Route
          path="/nepotism"
          element={
            <Details
              title="Nepotism & Favoritism"
              description="Nepotism and favoritism occur when personal relationships or family connections influence judicial decisions and appointments."
            />
          }
        />

        <Route
          path="/manipulation"
          element={
            <Details
              title="Case Manipulation"
              description="Case manipulation involves altering court documents, deliberately delaying proceedings, or interfering with evidence."
            />
          }
        />

        <Route
          path="/report"
          element={
            <Details
              title="Recognize & Report"
              description="Recognizing judicial corruption and reporting misconduct through appropriate official channels helps promote justice, transparency, and accountability."
            />
          }
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
