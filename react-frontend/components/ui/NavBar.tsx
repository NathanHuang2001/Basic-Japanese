'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container, Nav, Navbar } from "react-bootstrap";
import Seal from "./Seal";

const LINKS = [
  { href: "/", label: "Home", jp: "ホーム" },
  { href: "/chart", label: "Chart", jp: "五十音表" },
  { href: "/match", label: "Match", jp: "マッチング" },
  { href: "/quiz", label: "Quiz", jp: "クイズ" },
];

// Brand: the red seal next to a two-tone wordmark
const Brand: React.FC = () => (
  <span className="d-inline-flex align-items-center gap-2">
    <Seal />
    <span style={{ letterSpacing: "0.06em", lineHeight: 1 }}>
      <span className="fw-light text-dark">Moji </span>
      <span
        className="fw-bolder"
        style={{
          background: "linear-gradient(90deg, #d6336c, #f76707)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        Dojo
      </span>
    </span>
  </span>
);

// Frosted-glass bar that lets the sakura background show through
const NavBar: React.FC = () => {
  const pathname = usePathname();

  return (
    <Navbar
      expand="sm"
      sticky="top"
      className="py-2"
      style={{
        background: "rgba(255, 255, 255, 0.45)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.6)",
      }}
    >
      <Container>
        <Navbar.Brand as={Link} href="/" className="fs-5" aria-label="Moji Dojo">
          <Brand />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" style={{ minWidth: 44, minHeight: 44 }} />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto gap-1">
            {LINKS.map(({ href, label, jp }) => {
              const active = pathname === href;
              return (
                <Nav.Link
                  key={href}
                  as={Link}
                  href={href}
                  active={active}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-pill px-3 ${active ? "bg-white fw-semibold" : ""}`}
                >
                  <span className="d-flex flex-column align-items-center" style={{ lineHeight: 1.1 }}>
                    <span>{label}</span>
                    <small style={{ fontSize: "0.65rem", opacity: 0.7 }}>{jp}</small>
                  </span>
                </Nav.Link>
              );
            })}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
