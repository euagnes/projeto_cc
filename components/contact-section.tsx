import { petshop, whatsappLink } from "@/lib/petshop-content";

export function ContactSection() {
  return (
    <section id="contato" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="rounded-3xl bg-brand px-8 py-12 text-center text-white shadow-lg">
          <h2 className="text-3xl font-bold sm:text-4xl">Venha nos visitar!</h2>
          <p className="mt-3 text-orange-50">Agende pelo WhatsApp ou passe na nossa loja.</p>
          <div className="mt-8 grid gap-6 text-left sm:grid-cols-3">
            <div>
              <h3 className="font-semibold">📍 Endereço</h3>
              <p className="mt-1 text-sm text-orange-50">{petshop.address}</p>
            </div>
            <div>
              <h3 className="font-semibold">🕒 Horário</h3>
              {petshop.hours.map((hour) => (
                <p key={hour} className="mt-1 text-sm text-orange-50">{hour}</p>
              ))}
            </div>
            <div>
              <h3 className="font-semibold">📞 Telefone</h3>
              <p className="mt-1 text-sm text-orange-50">{petshop.phone}</p>
            </div>
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-full bg-white px-8 py-3 font-semibold text-brand-dark transition-colors hover:bg-brand-soft"
          >
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
