import { petshop } from "@/lib/petshop-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-orange-100 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-stone-500 sm:flex-row">
        <p>© {petshop.name}. Feito com 🧡 para os pets.</p>
        <div className="flex gap-6">
          <a href={petshop.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Instagram</a>
          <a href={petshop.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
