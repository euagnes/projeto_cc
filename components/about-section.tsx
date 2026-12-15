import { petshop, stats } from "@/lib/petshop-content";

export function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Sobre a {petshop.name}</h2>
          <p className="mt-4 text-stone-600">
            Nascemos do amor pelos animais. Nossa equipe é formada por tosadores, veterinários e cuidadores
            apaixonados, que tratam cada pet como se fosse da família.
          </p>
          <p className="mt-4 text-stone-600">
            Ambiente limpo, climatizado e seguro, com produtos de qualidade e atendimento personalizado.
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-brand-soft p-5 text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-2xl font-extrabold text-brand-dark sm:text-3xl">{stat.value}</dd>
              <dd className="mt-1 text-xs text-stone-600 sm:text-sm">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
