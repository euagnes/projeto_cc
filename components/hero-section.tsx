import { petshop, whatsappLink } from "@/lib/petshop-content";

export function HeroSection() {
  return (
    <section className="bg-brand-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="flex flex-col items-start gap-6">
          <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-dark">
            🐶 Seu pet merece o melhor
          </span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {petshop.tagline}
          </h1>
          <p className="max-w-md text-lg text-stone-600">{petshop.description}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink("Olá! Quero agendar um banho.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Agende um banho
            </a>
            <a
              href="#servicos"
              className="rounded-full border border-brand px-6 py-3 text-center font-semibold text-brand-dark transition-colors hover:bg-white"
            >
              Ver serviços
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <div
            aria-hidden="true"
            className="flex size-64 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white text-6xl shadow-xl sm:size-80 sm:text-7xl"
          >
            🐶🐱
          </div>
        </div>
      </div>
    </section>
  );
}
