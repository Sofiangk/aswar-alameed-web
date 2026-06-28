import Image from "next/image";
import { Container } from "./Container";
import { footer, company } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-stone-300">
      <div aria-hidden="true" className="wall-rule" />
      <Container className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Image
              src="/brand/logo-horizontal-light.svg"
              alt={company.nameAr}
              width={180}
              height={68}
              className="h-12 w-auto"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-stone-400">
              {company.nameArShort} {footer.tagline}، شركة ليبية تعمل وفق معايير
              مهنية في خدمة عملائها والجهات الرسمية.
            </p>
          </div>

          <nav aria-label="روابط التذييل">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-paper">
              روابط سريعة
            </h2>
            <ul className="mt-4 space-y-3">
              {footer.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[15px] text-stone-300 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-paper">
              تواصل
            </h2>
            <a
              href={`mailto:${company.email}`}
              dir="ltr"
              className="mt-4 inline-block text-[15px] text-stone-300 transition-colors hover:text-gold-400"
            >
              {company.email}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-[13.5px] text-stone-400">
            {footer.rightsTemplate(year)}
          </p>
        </div>
      </Container>
    </footer>
  );
}
