import Link from "next/link";

const footerLinks = {
  Produkt: [
    { label: "Features", href: "#features" },
    { label: "Module", href: "#modules" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#" },
  ],
  Ressourcen: [
    { label: "Dokumentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Status", href: "#" },
  ],
  Unternehmen: [
    { label: "Über uns", href: "#" },
    { label: "Karriere", href: "#" },
    { label: "Partner", href: "#" },
    { label: "Kontakt", href: "#cta" },
  ],
  Legal: [
    { label: "Datenschutz", href: "#" },
    { label: "AGB", href: "#" },
    { label: "Impressum", href: "#" },
    { label: "Cookie-Richtlinie", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-neutral-100 bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900">
                <span className="text-sm font-bold text-white">V</span>
              </div>
              <span className="text-lg font-semibold tracking-tight">VELYRA</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Next-Generation AI-Native
              <br />
              Enterprise Resource Planning
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-neutral-900">{category}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-neutral-400 transition-colors hover:text-neutral-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-neutral-100 pt-8 sm:flex-row">
          <p className="text-xs text-neutral-400">
            &copy; {new Date().getFullYear()} VELYRA. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Alle Systeme operativ
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
