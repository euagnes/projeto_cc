import { services } from "@/lib/petshop-content";

export function ServicesSection() {
  return (
    <section id="servicos" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Nossos serviços</h2>
          <p className="mt-3 text-stone-600">Tudo o que seu melhor amigo precisa, com qualidade e carinho.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div aria-hidden="true" className="mb-4 flex size-14 items-center justify-center rounded-xl bg-brand-soft text-3xl">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-stone-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
