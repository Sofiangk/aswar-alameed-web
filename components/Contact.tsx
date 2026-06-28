import { MapPin, Phone, Mail, Clock, Send, type LucideIcon } from "lucide-react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { contact, company } from "@/lib/content";

const icons: Record<string, LucideIcon> = {
  العنوان: MapPin,
  الهاتف: Phone,
  "البريد الإلكتروني": Mail,
  "ساعات العمل": Clock,
};

export function Contact() {
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(
    contact.mailtoSubject,
  )}`;

  return (
    <section id="contact" className="scroll-mt-20 bg-paper py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle title={contact.title} lead={contact.lead} />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {contact.fields.map((field) => {
                const Icon = icons[field.label] ?? Mail;
                return (
                  <li
                    key={field.label}
                    className="flex items-start gap-4 rounded-[var(--radius-card)] border border-line bg-paper p-5"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-navy-500">
                        {field.label}
                      </p>
                      {field.pending ? (
                        <span className="mt-1.5 inline-flex items-center rounded-md bg-gold-50 px-2.5 py-1 text-[13px] font-semibold text-gold-700 ring-1 ring-inset ring-gold-200">
                          {field.value}
                        </span>
                      ) : (
                        <p
                          className="mt-1 break-words text-[16px] font-medium text-navy-900"
                          dir={"ltr" in field && field.ltr ? "ltr" : undefined}
                          style={
                            "ltr" in field && field.ltr
                              ? { textAlign: "right", unicodeBidi: "plaintext" }
                              : undefined
                          }
                        >
                          {field.value}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[var(--radius-card)] bg-navy-900 p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[5px] bg-gold-500"
              />
              <h3 className="text-2xl font-bold text-paper">
                هل لديك مشروع أو استفسار؟
              </h3>
              <p className="mt-3 leading-relaxed text-stone-300">
                راسلنا عبر البريد الإلكتروني وسيقوم فريقنا بالرد عليك في أقرب وقت
                ممكن.
              </p>
              <a
                href={mailto}
                className="mt-7 inline-flex w-fit items-center gap-2.5 rounded-md bg-gold-500 px-7 py-3.5 text-base font-semibold text-navy-950 transition-colors hover:bg-gold-400"
              >
                <Send size={18} aria-hidden="true" />
                {contact.cta}
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
