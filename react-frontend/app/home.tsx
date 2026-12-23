'use client'
import { Col, Row } from "react-bootstrap";
import CharacterImage from "@/components/features/CharacterImage";
import PageContainer from "@/components/ui/PageContainer";
import Seal from "@/components/ui/Seal";

const SCRIPTS = [
  {
    title: "Hiragana",
    jp: "ひらがな",
    text: "46 basic sounds, plus voiced and combined forms. It writes native Japanese words and the grammar endings that connect them.",
    image: <CharacterImage character="あ" script="hiragana" size="60%" />,
  },
  {
    title: "Katakana",
    jp: "カタカナ",
    text: "The same sounds as hiragana, in sharper shapes. It is used for foreign loanwords, foreign names and emphasis.",
    image: <CharacterImage character="ア" script="katakana" size="60%" />,
  },
  {
    title: "Kanji",
    jp: "漢字",
    text: "Characters borrowed from Chinese that each carry a meaning. About 2,136 are taught as everyday kanji.",
    image: <CharacterImage character="漢字" src="/kanji-example.png" size="60%" />,
  },
];

export default function Home() {
  return (
    <div>
      <PageContainer>
        <header className="text-center mb-4" style={{ maxWidth: 720 }}>
          <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
            <div className="position-relative d-inline-block" style={{ isolation: "isolate" }}>
              <h1
                className="mb-0"
                style={{
                  fontFamily: "var(--font-yuji-syuku), serif",
                  fontWeight: 400,
                  fontSize: "3.5rem",
                  letterSpacing: "0.06em",
                  lineHeight: 1.1,
                  color: "#1f1a17",
                }}
              >
                Moji{" "}
                {/* Same pink-to-orange gradient as "Dojo" in the navbar */}
                <span
                  style={{
                    background: "linear-gradient(90deg, #d6336c, #f76707)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  Dojo
                </span>
              </h1>
              {/* Pink brush stroke behind the lower half of the title */}
              <span
                aria-hidden="true"
                className="position-absolute"
                style={{
                  left: "-3%",
                  right: "-3%",
                  bottom: "0.12em",
                  height: "0.35em",
                  zIndex: -1,
                  borderRadius: "999px",
                  transform: "rotate(-1.5deg)",
                  background:
                    "linear-gradient(90deg, rgba(255,143,171,0) 0%, rgba(255,143,171,0.85) 12%, rgba(255,183,197,0.9) 65%, rgba(255,143,171,0) 100%)",
                }}
              />
            </div>
            <Seal size={36} />
          </div>
          <p className="mb-0">
            Japanese is the national language of Japan and is spoken by about 125 million people. It is
            written with three scripts used together, and sentences usually put the verb last, with small
            particles marking the role of each word. Start with the two kana scripts, which cover every sound.
          </p>
        </header>
        <Row className="w-100 g-3">
          {SCRIPTS.map(({ title, jp, text, image }) => (
            <Col key={title} xs={12} md={4}>
              <div className="bg-white border rounded-3 h-100 p-4 d-flex flex-column align-items-center text-center gap-2">
                {image}
                <h2 className="h5 mb-0">
                  {title} <span className="text-muted fw-normal">{jp}</span>
                </h2>
                <p className="mb-0">{text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </PageContainer>
    </div>
  );
}
