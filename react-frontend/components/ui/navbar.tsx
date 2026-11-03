"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/quiz", label: "Quiz" },
  { href: "/character-page", label: "Character List" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link className="navbar-brand" href="/">
        Basic Japanese
      </Link>
      <ul className="navbar-nav">
        {links.map(({ href, label }) => (
          <li key={href} className="nav-item">
            <Link
              className={"nav-link" + (pathname === href ? " active" : "")}
              href={href}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
