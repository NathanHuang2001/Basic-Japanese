import Link from "next/link";

const sampleKana = [
  { kana: "あ", romaji: "a" },
  { kana: "か", romaji: "ka" },
  { kana: "さ", romaji: "sa" },
  { kana: "た", romaji: "ta" },
  { kana: "な", romaji: "na" },
  { kana: "ア", romaji: "a" },
  { kana: "カ", romaji: "ka" },
  { kana: "サ", romaji: "sa" },
  { kana: "タ", romaji: "ta" },
  { kana: "ナ", romaji: "na" },
];

const features = [
  {
    icon: "🎴",
    title: "Hiragana & Katakana",
    text: "Study both major phonetic scripts with authentic character imagery and clean representations.",
  },
  {
    icon: "🎯",
    title: "Multiple Quiz Modes",
    text: "Choose between a focused single-card flow or an overview multi-card grid to test yourself at your own pace.",
  },
  {
    icon: "✍️",
    title: "Romaji Verification",
    text: "Input romaji pronunciations directly and get instant server-backed validation of your answers.",
  },
  {
    icon: "📊",
    title: "Instant Results",
    text: "See your accuracy score immediately and identify which characters need more revision.",
  },
];

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-white text-dark">
      {/* Hero */}
      <section className="bg-dark text-white text-center py-5 border-bottom border-secondary">
        <div className="container py-4">
          <span className="badge bg-danger mb-3 px-3 py-2 text-uppercase fs-6">
            日本語を学ぼう • Learn Japanese
          </span>
          <h1 className="display-4 fw-bold mb-3">Master Hiragana & Katakana</h1>
          <p className="lead text-white-50 col-lg-8 mx-auto mb-4">
            Start your Japanese language journey here. Practice fundamental kana
            characters through interactive flashcards, typing romaji, and
            testing your recall with real-time feedback.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link href="/quiz" className="btn btn-primary btn-lg px-4 py-2">
              Start Quiz
            </Link>
            <a
              href="#features"
              className="btn btn-outline-light btn-lg px-4 py-2"
            >
              Learn More
            </a>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-2 mt-5">
            {sampleKana.map((item, idx) => (
              <div
                key={idx}
                className="card bg-secondary bg-opacity-25 border border-secondary text-center px-3 py-2 rounded"
              >
                <span className="d-block fs-3 fw-bold text-white">
                  {item.kana}
                </span>
                <span className="text-white-50 small">{item.romaji}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Why Practice with Basic Japanese?</h2>
            <p className="text-muted">
              Everything you need to memorize and master Japanese syllabaries
            </p>
          </div>
          <div className="row g-4">
            {features.map((f) => (
              <div key={f.title} className="col-md-6 col-lg-3">
                <div className="card h-100 shadow-sm border-0 text-center p-3 rounded-3">
                  <div className="card-body">
                    <div className="fs-1 mb-3">{f.icon}</div>
                    <h3 className="card-title h5 fw-semibold">{f.title}</h3>
                    <p className="card-text text-muted small">{f.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Script guide */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <div className="card p-4 border shadow-sm rounded-3">
                <div className="d-flex align-items-center mb-2">
                  <span className="badge bg-primary me-2">Script 1</span>
                  <h3 className="h5 mb-0 fw-bold">Hiragana (ひらがな)</h3>
                </div>
                <p className="text-muted small mb-0">
                  Hiragana consists of 46 primary characters used for native
                  Japanese words, grammatical particles, and verb inflections.
                  It is the foundational script every learner starts with.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card p-4 border shadow-sm rounded-3">
                <div className="d-flex align-items-center mb-2">
                  <span className="badge bg-success me-2">Script 2</span>
                  <h3 className="h5 mb-0 fw-bold">Katakana (カタカナ)</h3>
                </div>
                <p className="text-muted small mb-0">
                  Katakana consists of 46 corresponding characters used
                  predominantly for foreign loanwords, international names,
                  onomatopoeia, and technical terminology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 bg-primary text-white text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to test your knowledge?</h2>
          <p className="lead mb-4">
            Take a quick quiz and see how many characters you can identify!
          </p>
          <Link
            href="/quiz"
            className="btn btn-light btn-lg px-4 py-2 fw-semibold text-primary"
          >
            Go to Quiz
          </Link>
        </div>
      </section>

      <footer className="py-4 bg-dark text-white-50 text-center small mt-auto">
        <div className="container">
          <p className="mb-0">Basic Japanese • Built with Django & React</p>
        </div>
      </footer>
    </div>
  );
}
