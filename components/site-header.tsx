import { navLinks, petshop, whatsappLink } from "@/lib/petshop-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 text-lg font-bold text-brand-dark">
          <span aria-hidden="true">🐾</span>
          {petshop.name}
        </a>
        <nav className="hidden gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-brand">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Agendar
        </a>
      </div>
    </header>
  );
}
