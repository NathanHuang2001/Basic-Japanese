"use client";
import Link from "next/link";
import { useState } from "react";
import { getCharts } from "../../lib/kana";
import styles from "./character-page.module.css";

type Script = "hiragana" | "katakana";

const scripts: { id: Script; label: string; jp: string }[] = [
  { id: "hiragana", label: "Hiragana", jp: "ひらがな" },
  { id: "katakana", label: "Katakana", jp: "カタカナ" },
];

export default function CharacterPage() {
  const [script, setScript] = useState<Script>("hiragana");
  const charts = getCharts(script);
  const active = scripts.find((s) => s.id === script)!;

  return (
    <div className="d-flex flex-column flex-grow-1 bg-white">
      {/* Hero */}
      <section className="bg-dark text-white text-center py-5 border-bottom border-secondary">
        <div className="container py-3">
          <span className="badge bg-danger mb-3 px-3 py-2 text-uppercase fs-6">
            文字 • Characters
          </span>
          <h1 className="display-5 fw-bold mb-3">Character Chart</h1>
          <p className="lead text-white-50 col-lg-8 mx-auto mb-4">
            Browse every {active.label} ({active.jp}) character, organized by
            consonant and vowel sound.
          </p>
          <div className="btn-group" role="group" aria-label="Script">
            {scripts.map((s) => (
              <button
                key={s.id}
                type="button"
                className={
                  "btn btn-lg px-4 " +
                  (script === s.id ? "btn-primary" : "btn-outline-light")
                }
                onClick={() => setScript(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Charts */}
      <section className="py-5 bg-light flex-grow-1">
        <div className={`container ${styles.page}`}>
          {charts.map((chart, i) => (
            <div
              key={chart.title}
              className="card border-0 shadow-sm rounded-3 mb-4"
            >
              <div className="card-body p-4">
                <div className="d-flex align-items-center mb-3">
                  <span
                    className={`badge me-2 ${i === 0 ? "bg-primary" : i === 1 ? "bg-success" : "bg-danger"}`}
                  >
                    {i + 1}
                  </span>
                  <h2 className="h5 mb-0 fw-bold">{chart.title}</h2>
                </div>
                <div className="table-responsive">
                  <table className="table table-bordered text-center align-middle mb-0">
                    <thead className="table-dark">
                      <tr>
                        <th scope="col"></th>
                        {chart.columns.map((c) => (
                          <th key={c} scope="col">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {chart.rows.map((r, ri) => (
                        <tr key={ri}>
                          <th
                            scope="row"
                            className={`table-light ${styles.rowLabel}`}
                          >
                            {r.label}
                          </th>
                          {r.cells.map((c, j) => (
                            <td
                              key={j}
                              className={`${styles.cell} ${c ? "" : styles.empty}`}
                            >
                              {c && (
                                <>
                                  <div className={styles.kana}>{c.kana}</div>
                                  <div className={styles.romaji}>
                                    {c.romaji}
                                  </div>
                                </>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 bg-primary text-white text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to test your knowledge?</h2>
          <Link
            href="/quiz"
            className="btn btn-light btn-lg px-4 py-2 fw-semibold text-primary"
          >
            Go to Quiz
          </Link>
        </div>
      </section>
    </div>
  );
}
