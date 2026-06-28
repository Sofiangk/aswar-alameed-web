import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { CompanyInfo } from "@/components/CompanyInfo";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { company, services } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: company.nameAr,
  alternateName: company.nameEn,
  email: company.email,
  url: "https://aswaralameed.ly",
  address: {
    "@type": "PostalAddress",
    addressCountry: "LY",
  },
  areaServed: "LY",
  knowsAbout: services.items.map((s) => s.title),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <CompanyInfo />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
