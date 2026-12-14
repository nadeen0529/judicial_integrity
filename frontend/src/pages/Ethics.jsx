import React from "react";

// ---------- Data ----------
const NAV_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "Impact", href: "impact.html" },
  { label: "Solutions", href: "solutions.html" },
  { label: "Ethics", href: "ethics.html" },
];

const PILLARS = [
  {
    title: "Conflict of Interest & Recusal",
    text: "Judges must step aside from cases involving personal, financial, or family ties.",
  },
  {
    title: "Off-Bench Propriety",
    text: "Maintaining high standards of personal conduct in public life to protect court respect.",
  },
  {
    title: "Diligence & Competence",
    text: "Issuing prompt, well-reasoned decisions and staying updated on legal knowledge.",
  },
  {
    title: "Financial Disclosure",
    text: "Transparent declaration of personal assets to prevent illicit enrichment.",
  },
  {
    title: "Ex Parte Communication",
    text: "Prohibiting private discussions between judges and one party without others present.",
  },
  {
    title: "Equal Treatment",
    text: "Treating all litigants, lawyers, and witnesses with dignity and fairness.",
  },
];

const COMPLIANCE_CARDS = [
  {
    title: "Mandatory Ethics Training",
    text: "Regular training programs for judicial officers on emerging ethical dilemmas.",
  },
  {
    title: "Conduct Commissions",
    text: "Independent bodies to review ethical complaints and enforce sanctions fairly.",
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
    <section className="hero-impact bg-blue-800 text-white p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
      <div className="hero-impact-text space-y-3">
        <span className="badge bg-yellow-500 text-black text-xs font-bold p-1 rounded inline-block">
          {badge}
        </span>
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="text-sm">{text}</p>
      </div>
      <div className="hero-impact-img w-full md:w-1/3">
        <img src={image} alt={imageAlt} className="rounded border w-full h-auto" />
      </div>
    </section>
  );
}

function PillarCard({ title, text }) {
  return (
    <div className="impact-card bg-white p-4 border border-gray-300 rounded border-t-4 border-t-yellow-500">
      <h3 className="font-bold text-lg mb-1">{title}</h3>
      <p className="text-xs text-gray-600">{text}</p>
    </div>
  );
}

function Principles() {
  return (
    <section className="principles space-y-4 text-center">
      <h2 className="text-2xl font-bold">Six Pillars of Judicial Ethics</h2>
      <p className="principles-intro text-sm text-gray-600">
        Fundamental duties that ensure every legal decision remains fair, objective, and transparent.
      </p>
      <div className="cards-grid grid md:grid-cols-3 gap-4 text-left">
        {PILLARS.map((pillar) => (
          <PillarCard key={pillar.title} title={pillar.title} text={pillar.text} />
        ))}
      </div>
    </section>
  );
}

function SmallCard({ title, text }) {
  return (
    <div className="small-card bg-gray-50 p-3 border rounded w-1/2">
      <h3 className="font-bold text-sm">{title}</h3>
      <p className="text-xs text-gray-600">{text}</p>
    </div>
  );
}

function CalloutBox() {
  return (
    <div className="callout-box bg-blue-900 text-white p-4 rounded flex justify-between items-center gap-2">
      <div>
        <h3 className="font-bold text-yellow-400 text-sm">Explore Preventive Solutions</h3>
        <p className="text-xs">
          See how technology and structural reforms protect judicial ethics.
        </p>
      </div>
      <a
        href="solutions.html"
        className="btn-gold bg-yellow-500 text-black font-bold p-2 rounded text-xs inline-block"
      >
        View Solutions
      </a>
    </div>
  );
}

function Compliance() {
  return (
    <section className="about-section bg-white p-6 rounded border space-y-3">
      <div className="about-text space-y-3">
        <span className="small-title text-xs font-bold text-yellow-600">
          PRACTICAL COMPLIANCE
        </span>
        <h2 className="text-2xl font-bold">Enforcing Ethical Compliance in Courts</h2>
        <p className="text-sm text-gray-600">
          Codes of conduct work best when supported by independent oversight and ongoing ethics education.
        </p>
        <div className="two-cards flex gap-3">
          {COMPLIANCE_CARDS.map((card) => (
            <SmallCard key={card.title} title={card.title} text={card.text} />
          ))}
        </div>
        <CalloutBox />
      </div>
    </section>
  );
}

// ---------- Page ----------
export default function Ethics() {
  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen">
      <Hero
        badge="Codes of Conduct & Standards"
        title="Judicial Ethics & Standards"
        text="Ethical standards guide judges and court personnel to ensure fairness, prevent conflicts of interest, and maintain public confidence."
        image="w1.jpg"
        imageAlt="Judicial Ethics"
      />
      <main className="p-8 max-w-5xl mx-auto space-y-8">
        <Principles />
        <Compliance />
      </main>
    </div>
  );
}
