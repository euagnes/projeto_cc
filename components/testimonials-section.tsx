import { testimonials } from "@/lib/petshop-content";

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">O que dizem os tutores</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
              <blockquote className="text-stone-700">“{item.quote}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold">{item.name}</span>
                <span className="text-stone-500"> · {item.pet}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
