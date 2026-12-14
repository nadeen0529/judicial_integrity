import React from "react";

// ---------- Data ----------
const NAV_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "Impact", href: "impact.html" },
  { label: "Solutions", href: "solutions.html" },
  { label: "Ethics", href: "ethics.html" },
  { label: "Transparency", href: "transparency.html" },
];

const FEATURES = [
  {
    title: "Open Procedures",
    text: "Public hearings and published court calendars let citizens and journalists observe how cases are handled.",
  },
  {
    title: "Clear Decisions",
    text: "Written judgments explain the facts and legal rules behind every verdict in plain, understandable terms.",
  },
  {
    title: "Public Access",
    text: "Digital dockets, fee schedules, and court performance statistics empower citizens to track their cases.",
  },
  {
    title: "Public Trust",
    text: "When courts operate openly, rumors decline and society gains confidence in the fairness of legal outcomes.",
  },
];

// ---------- Components ----------
function Header({ activePage }) {
  return (
    <header className="bg-blue-900 text-white p-4 flex justify-between items-center">
      <div className="logo-text">
        <h1 className="text-2xl font-bold text-yellow-400">Judicial Integrity</h1>
        <span className="text-xs text-gray-300">Civic Education Portal</span>
      </div>
      <nav className="flex gap-4">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={
              link.label === activePage
                ? "text-yellow-400 font-bold"
                : "hover:text-yellow-300"
            }
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero({ badge, title, text, image, imageAlt }) {
  return (
    <section className="hero-impact p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
      <div className="hero-impact-text space-y-3">
        <span className="badge bg-blue-200 text-blue-900 text-xs font-bold p-1 rounded inline-block">
          {badge}
        </span>
        <h2 className="text-3xl font-bold text-blue-900">{title}</h2>
        <p className="text-sm text-gray-600">{text}</p>
      </div>
      <div className="hero-impact-img w-full md:w-1/3">
        <img src={image} alt={imageAlt} className="rounded border w-full h-auto" />
      </div>
    </section>
  );
}

function FeatureCard({ title, text }) {
  return (
    <div className="impact-card bg-white p-4 border border-gray-300 rounded">
      <h3 className="font-bold text-lg mb-1 text-blue-900">{title}</h3>
      <p className="text-xs text-gray-600">{text}</p>
    </div>
  );
}

function FeaturesGrid() {
  return (
    <section className="p-8 bg-gray-200">
      <div className="cards-grid grid md:grid-cols-2 gap-4">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} title={feature.title} text={feature.text} />
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-blue-900 text-white p-6 text-center">
      <h3 className="text-lg font-bold text-yellow-400">Judicial Integrity</h3>
      <p className="text-xs text-gray-300 mt-2">
        Civic Education Portal — University Web 1 Project
      </p>
      <p className="text-xs text-gray-300 mt-2">Transparency in the Judicial System</p>
    </footer>
  );
}

// ---------- Page ----------
export default function Transparency() {
  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen">
      <main>
        <Hero
          badge="Openness & Clarity"
          title="Transparency in the Judicial System"
          text="Justice must not only be done—it must be seen to be done. Transparency opens court procedures, reasoning, and public records so citizens can verify fairness."
          image="w2.jpg"
          imageAlt="Judicial Transparency"
        />
        <FeaturesGrid />
      </main>
      <Footer />
    </div>
  );
}
