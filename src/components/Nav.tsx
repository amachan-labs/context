import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="border-b border-ink/10 bg-cream/80 backdrop-blur sticky top-0 z-50">
      <div className="container-wide flex items-center justify-between py-5">
        <Link
          href="/"
          className="font-serif text-xl tracking-wide hover:text-accent transition-colors"
        >
          Portfolio
        </Link>
        <nav>
          <ul className="flex gap-6 md:gap-10 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="link-underline hover:text-accent transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
