import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { about } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-surface py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle title={about.title} />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xl font-semibold leading-relaxed text-navy-900 sm:text-2xl">
              {about.lead}
            </p>
            <div className="mt-6 space-y-5 text-[17px] leading-[1.9] text-navy-700">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="rounded-[var(--radius-card)] border border-line bg-paper p-2">
              <ul className="divide-y divide-line">
                {about.values.map((value) => (
                  <li key={value.title} className="flex gap-4 p-5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 shrink-0 bg-gold-500"
                      style={{
                        clipPath:
                          "polygon(0 100%,0 40%,25% 40%,25% 0,50% 0,50% 40%,75% 40%,75% 0,100% 0,100% 100%)",
                      }}
                    />
                    <div>
                      <h3 className="text-lg font-bold text-navy-900">
                        {value.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-navy-500">
                        {value.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
