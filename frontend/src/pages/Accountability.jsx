import React from "react";

// ---------- Data ----------
const NAV_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "Impact", href: "impact.html" },
  { label: "Solutions", href: "solutions.html" },
  { label: "Ethics", href: "ethics.html" },
  { label: "Transparency", href: "transparency.html" },
  { label: "Accountability", href: "accountability.html" },
];

const FEATURES = [
  {
    title: "Responsibility & Ethical Standards",
    text: "Judges and court administrators must follow published codes of conduct, declare assets, and justify every ruling with sound legal reasoning.",
  },
  {
    title: "Independent Oversight Bodies",
    text: "Judicial councils and ethics commissions review public complaints fairly without letting politicians punish judges for unpopular rulings.",
  },
  {
    title: "Consequences of Misconduct",
    text: "Proportionate disciplinary actions—from formal reprimands and suspension to removal or prosecution—deter abuse of office.",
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
    <section className="hero-impact bg-gray-200 p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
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

function CtaCard({ title, text, linkText, href }) {
  return (
    <div className="impact-card bg-blue-900 text-white p-4 rounded">
      <h3 className="font-bold text-lg mb-2 text-yellow-400">{title}</h3>
      <p className="text-xs text-gray-200 mb-3">{text}</p>
      <a
        href={href}
        className="bg-yellow-500 text-black font-bold p-2 rounded text-xs inline-block"
      >
        {linkText}
      </a>
    </div>
  );
}

function FeaturesGrid() {
  return (
    <section className="p-8 max-w-5xl mx-auto">
      <div className="cards-grid grid md:grid-cols-2 gap-4">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} title={feature.title} text={feature.text} />
        ))}
        <CtaCard
          title="Why Accountability Strengthens Justice"
          text="When misconduct is addressed fairly and openly, citizens respect honest judges and trust the courts."
          linkText="Next: Reporting Corruption"
          href="reporting.html"
        />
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
      <p className="text-xs text-gray-300 mt-2">Judicial Accountability</p>
    </footer>
  );
}

// ---------- Page ----------
export default function Accountability() {
  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen">
      <main>
        <Hero
          badge="Institutional Oversight"
          title="Judicial Accountability"
          text="Independence and accountability work together: judges must be free from political interference while remaining answerable to clear ethical and legal standards."
          image="w3.jpg"
          imageAlt="Judicial Accountability"
        />
        <FeaturesGrid />
      </main>
      <Footer />
    </div>
  );
}
