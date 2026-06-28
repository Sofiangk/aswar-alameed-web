import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Container } from "./Container";
import { hero, company } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-paper pt-[68px]"
    >
      {/* Faint blueprint grid — geometric, no imagery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to left, rgba(13,59,102,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,59,102,0.05) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(120% 90% at 80% 0%, #000 35%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 80% 0%, #000 35%, transparent 80%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] -z-10 h-[420px] w-[420px] rounded-full bg-gold-100/40 blur-3xl"
      />

      <Container className="grid min-h-[calc(100dvh-68px)] items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-navy-500 sm:text-base">
            {hero.eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-[1.15] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
            {hero.title}
            <span className="mt-2 block text-2xl font-semibold text-gold-600 sm:text-3xl lg:text-[2.1rem]">
              {hero.titleRest}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-700">
            {hero.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-3.5 text-base font-semibold text-navy-950 shadow-sm transition-all hover:bg-gold-400 active:translate-y-px"
            >
              {hero.primaryCta}
            </a>
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-md px-5 py-3.5 text-base font-semibold text-navy-800 transition-colors hover:text-navy-950"
            >
              تعرّف على خدماتنا
              <ArrowLeft
                size={18}
                className="transition-transform group-hover:-translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Brand plaque — the hero's focal visual, built entirely from the logo */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[14px] border border-gold-300/50"
            />
            <div className="relative overflow-hidden rounded-[14px] bg-navy-900 p-8 shadow-[0_30px_60px_-30px_rgba(10,28,46,0.6)] sm:p-10">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[6px] bg-gold-500"
              />
              <Image
                src="/brand/logo-vertical-light.svg"
                alt={company.nameAr}
                width={320}
                height={360}
                priority
                className="mx-auto h-auto w-full max-w-[230px]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
