import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { companyInfo } from "@/lib/content";
import { cn } from "@/lib/utils";

export function CompanyInfo() {
  return (
    <section id="company" className="scroll-mt-20 bg-surface py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle title={companyInfo.title} lead={companyInfo.lead} />
        </Reveal>

        <Reveal className="mt-12" delay={80}>
          <dl className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
            {companyInfo.rows.map((row, i) => (
              <div
                key={row.label}
                className={cn(
                  "grid gap-1 px-6 py-5 sm:grid-cols-[14rem_1fr] sm:items-baseline sm:gap-6",
                  i !== 0 && "border-t border-line",
                )}
              >
                <dt className="text-[15px] font-semibold text-navy-500">
                  {row.label}
                </dt>
                <dd
                  className={cn(
                    "text-[16px] font-medium text-navy-900",
                    "ltr" in row && row.ltr && "tnum",
                  )}
                  dir={"ltr" in row && row.ltr ? "ltr" : undefined}
                  style={
                    "ltr" in row && row.ltr
                      ? { textAlign: "right", unicodeBidi: "plaintext" }
                      : undefined
                  }
                >
                  {row.pending ? (
                    <span className="inline-flex items-center rounded-md bg-gold-50 px-2.5 py-1 text-[13px] font-semibold text-gold-700 ring-1 ring-inset ring-gold-200">
                      {row.value}
                    </span>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
