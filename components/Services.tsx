import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-paper py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle title={services.title} lead={services.lead} />
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal as="li" key={service.title} delay={(i % 3) * 90}>
                <article className="group relative h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-200 hover:shadow-[0_24px_48px_-28px_rgba(10,28,46,0.45)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-right scale-x-0 bg-gold-500 transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition-colors group-hover:bg-navy-900 group-hover:text-gold-400">
                    <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-navy-500">
                    {service.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
