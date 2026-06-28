/**
 * Single source of truth for all site content (Arabic).
 * Values that the company hasn't provided yet use the agreed placeholder
 * "يُضاف لاحقًا" — never fabricated. See content rules in the brief.
 */

export const PENDING = "يُضاف لاحقًا";

export const company = {
  nameAr: "أسوار العميد للمقاولات العامة والاستثمار العقاري",
  nameArShort: "أسوار العميد",
  nameEn: "Aswar Al-Ameed Company For General Contracting and Real Estate Investment",
  email: "info@aswaralameed.ly",
  phoneDisplay: PENDING,
  phoneHref: "",
};

export const nav = [
  { id: "home", label: "الرئيسية" },
  { id: "about", label: "من نحن" },
  { id: "services", label: "خدماتنا" },
  { id: "company", label: "بيانات الشركة" },
  { id: "contact", label: "تواصل معنا" },
] as const;

export const hero = {
  eyebrow: "شركة ليبية للمقاولات العامة والاستثمار العقاري",
  title: "أسوار العميد",
  titleRest: "للمقاولات العامة والاستثمار العقاري",
  description:
    "شركة ليبية متخصصة في أعمال المقاولات العامة والاستثمار العقاري، ملتزمة بتقديم حلول احترافية وفق أعلى معايير الجودة.",
  primaryCta: "تواصل معنا",
};

export const about = {
  title: "من نحن",
  lead: "نبني على أساس من الثقة والالتزام والكفاءة الهندسية.",
  paragraphs: [
    "أسوار العميد للمقاولات العامة والاستثمار العقاري شركة ليبية تعمل في مجالات المقاولات العامة والإنشاءات والاستثمار العقاري، وتسعى إلى المساهمة في تطوير البنية العمرانية من خلال تنفيذ المشاريع وفق معايير مهنية واضحة.",
    "تقوم رؤيتنا على تقديم خدمات موثوقة تجمع بين جودة التنفيذ والالتزام بالمواعيد وحُسن إدارة الموارد، بما يحقق تطلعات عملائنا من أفراد ومؤسسات وجهات رسمية.",
    "نلتزم بالشفافية في التعامل وبالمعايير المعتمدة في كل مرحلة من مراحل العمل، إيمانًا منا بأن الثقة هي الأساس الذي تُبنى عليه العلاقات المهنية طويلة الأمد.",
  ],
  values: [
    { title: "الجودة", body: "تنفيذ يلتزم بالمعايير الهندسية المعتمدة في كل مرحلة." },
    { title: "الالتزام", body: "احترام المواعيد والنطاق المتفق عليه دون مساومة." },
    { title: "الشفافية", body: "وضوح في التعامل والتعاقد مع العملاء والجهات الرسمية." },
  ],
};

import {
  HardHat,
  Building2,
  Network,
  ClipboardList,
  Landmark,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  body: string;
  icon: LucideIcon;
};

export const services = {
  title: "خدماتنا",
  lead: "مجالات عمل متكاملة تغطي دورة المشروع من التخطيط حتى التسليم.",
  items: [
    {
      title: "المقاولات العامة",
      body: "تنفيذ أعمال المقاولات العامة بمختلف نطاقاتها وفق المواصفات المعتمدة.",
      icon: HardHat,
    },
    {
      title: "الإنشاءات والمباني",
      body: "إنشاء المباني السكنية والتجارية والإدارية بجودة تنفيذ عالية.",
      icon: Building2,
    },
    {
      title: "أعمال البنية التحتية",
      body: "تنفيذ مشاريع البنية التحتية المرتبطة بالخدمات والمرافق العامة.",
      icon: Network,
    },
    {
      title: "تنفيذ المشاريع",
      body: "إدارة عمليات التنفيذ الميداني وضبط الجودة والمواعيد حتى التسليم.",
      icon: ClipboardList,
    },
    {
      title: "الاستثمار العقاري",
      body: "تطوير الفرص العقارية وإدارتها بما يحقق قيمة مستدامة للمستثمرين.",
      icon: Landmark,
    },
    {
      title: "إدارة المشاريع",
      body: "تخطيط الموارد ومتابعة الأداء والتنسيق بين أطراف المشروع المختلفة.",
      icon: Briefcase,
    },
  ] satisfies Service[],
};

export const companyInfo = {
  title: "بيانات الشركة",
  lead: "المعلومات الرسمية للشركة. تُستكمل البيانات النظامية عند توفّرها.",
  rows: [
    { label: "اسم الشركة", value: company.nameAr, pending: false },
    { label: "الاسم بالإنجليزية", value: company.nameEn, pending: false, ltr: true },
    { label: "رقم السجل التجاري", value: PENDING, pending: true },
    { label: "الرقم الضريبي", value: PENDING, pending: true },
    { label: "رقم القيد بالغرفة التجارية", value: PENDING, pending: true },
    { label: "النشاط", value: "المقاولات العامة والاستثمار العقاري", pending: false },
    { label: "المقر الرئيسي", value: PENDING, pending: true },
    { label: "الدولة", value: "ليبيا", pending: false },
  ],
};

export const contact = {
  title: "تواصل معنا",
  lead: "نسعد بالتواصل مع العملاء والجهات الرسمية والشركاء.",
  fields: [
    { label: "العنوان", value: PENDING, pending: true },
    { label: "الهاتف", value: PENDING, pending: true },
    { label: "البريد الإلكتروني", value: company.email, pending: false, ltr: true },
    { label: "ساعات العمل", value: PENDING, pending: true },
  ],
  cta: "إرسال بريد إلكتروني",
  mailtoSubject: "استفسار عبر الموقع الإلكتروني",
};

export const footer = {
  tagline: "للمقاولات العامة والاستثمار العقاري",
  links: [
    { id: "home", label: "الرئيسية" },
    { id: "about", label: "من نحن" },
    { id: "services", label: "الخدمات" },
    { id: "contact", label: "تواصل معنا" },
  ],
  rightsTemplate: (year: number) =>
    `© ${year} ${company.nameArShort}. جميع الحقوق محفوظة.`,
};
