import type { Department } from "./departments";
import type { Locale } from "./i18n";
import type { Price } from "./money";

export type RequestStatus = "pending" | "approved" | "rejected";

type LocalizedText = Record<Locale, string>;

/** A request in one language, ready to show on screen. */
export type TrainingRequest = {
  id: string;
  employee: string;
  department: Department;
  training: string;
  reason: string;
  /** Empty when the employee has no specific provider. */
  provider: string;
  startsOn: string;
  /** Null when the employee did not give a price. */
  price: Price | null;
  submittedOn: string;
  status: RequestStatus;
};

/** What the employee fills in. The database adds the rest, with the name and department from their profile. */
export type NewRequest = Omit<
  TrainingRequest,
  "id" | "employee" | "department" | "submittedOn" | "status"
>;

type SampleRequest = Omit<TrainingRequest, "employee" | "training" | "reason" | "provider"> & {
  employee: LocalizedText;
  training: LocalizedText;
  reason: LocalizedText;
  provider: LocalizedText | null;
};

const providers = {
  academy: { en: "Example Academy", ar: "أكاديمية المثال" },
  institute: { en: "Sample Skills Institute", ar: "معهد المهارات النموذجي" },
  online: { en: "Demo Learning Online", ar: "منصة التعلّم التجريبية" },
};

/**
 * Made-up data only. The family names are Arabic words such as "example",
 * "sample" and "imaginary", so they cannot be mistaken for real people.
 */
const sampleRequests: SampleRequest[] = [
  {
    id: "TR-1010",
    employee: { en: "Noor Al-Mithal", ar: "نور المثال" },
    department: "it",
    training: { en: "Cloud Security Fundamentals", ar: "أساسيات أمن الحوسبة السحابية" },
    reason: {
      en: "I look after our cloud accounts and want to keep them secure.",
      ar: "أدير حساباتنا السحابية وأريد الحفاظ على أمانها.",
    },
    provider: providers.academy,
    startsOn: "2027-02-07",
    price: { amount: 420, currency: "KWD" },
    submittedOn: "2026-12-22",
    status: "pending",
  },
  {
    id: "TR-1009",
    employee: { en: "Sami Al-Tajreebi", ar: "سامي التجريبي" },
    department: "finance",
    training: { en: "Advanced Excel for Financial Reporting", ar: "إكسل المتقدم لإعداد التقارير المالية" },
    reason: {
      en: "Monthly reports take me too long to prepare by hand.",
      ar: "يستغرق إعداد التقارير الشهرية يدويًا وقتًا طويلًا.",
    },
    provider: providers.online,
    startsOn: "2027-01-17",
    price: { amount: 95, currency: "USD" },
    submittedOn: "2026-12-20",
    status: "pending",
  },
  {
    id: "TR-1008",
    employee: { en: "Hala Al-Khayali", ar: "هلا الخيالي" },
    department: "marketing",
    training: { en: "Content Strategy Workshop", ar: "ورشة استراتيجية المحتوى" },
    reason: {
      en: "We are planning new campaigns and need a clear content plan.",
      ar: "نخطط لحملات جديدة ونحتاج إلى خطة محتوى واضحة.",
    },
    provider: providers.institute,
    startsOn: "2027-01-24",
    price: { amount: 180, currency: "KWD" },
    submittedOn: "2026-12-17",
    status: "approved",
  },
  {
    id: "TR-1007",
    employee: { en: "Tariq Al-Namouthaj", ar: "طارق النموذج" },
    department: "operations",
    training: { en: "Project Management Essentials", ar: "أساسيات إدارة المشاريع" },
    reason: {
      en: "I will lead my first project next quarter.",
      ar: "سأقود أول مشروع لي في الربع القادم.",
    },
    provider: providers.academy,
    startsOn: "2027-02-14",
    price: { amount: 350, currency: "KWD" },
    submittedOn: "2026-12-14",
    status: "approved",
  },
  {
    id: "TR-1006",
    employee: { en: "Reem Al-Iftiradi", ar: "ريم الافتراضي" },
    department: "hr",
    training: { en: "Interviewing and Hiring Skills", ar: "مهارات المقابلات والتوظيف" },
    reason: {
      en: "I have started interviewing candidates for my team.",
      ar: "بدأت بإجراء مقابلات مع المرشحين لفريقي.",
    },
    provider: null,
    startsOn: "2027-01-10",
    price: { amount: 140, currency: "KWD" },
    submittedOn: "2026-12-10",
    status: "pending",
  },
  {
    id: "TR-1005",
    employee: { en: "Ziad Al-Mithal", ar: "زياد المثال" },
    department: "it",
    training: { en: "International Developer Conference", ar: "المؤتمر الدولي للمطورين" },
    reason: {
      en: "I want to learn what other development teams are doing.",
      ar: "أريد التعرّف على ما تقوم به فرق التطوير الأخرى.",
    },
    provider: providers.online,
    startsOn: "2027-03-09",
    price: { amount: 1250, currency: "USD" },
    submittedOn: "2026-12-06",
    status: "rejected",
  },
  {
    id: "TR-1004",
    employee: { en: "Maya Al-Tajreebi", ar: "مايا التجريبي" },
    department: "finance",
    training: { en: "Budget Planning and Forecasting", ar: "تخطيط الميزانية والتنبؤ المالي" },
    reason: {
      en: "I am taking over the yearly budget for my department.",
      ar: "سأتولى إعداد الميزانية السنوية لقسمي.",
    },
    provider: providers.academy,
    startsOn: "2027-01-12",
    price: { amount: 275, currency: "KWD" },
    submittedOn: "2026-12-01",
    status: "approved",
  },
  {
    id: "TR-1003",
    employee: { en: "Omar Al-Khayali", ar: "عمر الخيالي" },
    department: "operations",
    training: { en: "Workplace Safety and First Aid", ar: "السلامة المهنية والإسعافات الأولية" },
    reason: {
      en: "Our site needs one more trained first aider.",
      ar: "يحتاج موقعنا إلى مسعف مدرَّب إضافي.",
    },
    provider: null,
    startsOn: "2027-01-05",
    price: null,
    submittedOn: "2026-11-26",
    status: "approved",
  },
  {
    id: "TR-1002",
    employee: { en: "Lina Al-Namouthaj", ar: "لينا النموذج" },
    department: "marketing",
    training: { en: "Product Photography", ar: "تصوير المنتجات" },
    reason: {
      en: "I want to take product photos without hiring a studio.",
      ar: "أريد تصوير المنتجات دون الاستعانة باستوديو.",
    },
    provider: providers.online,
    startsOn: "2026-12-29",
    price: { amount: 210, currency: "USD" },
    submittedOn: "2026-11-19",
    status: "rejected",
  },
];

export function getSampleRequests(locale: Locale): TrainingRequest[] {
  return sampleRequests.map((request) => ({
    ...request,
    employee: request.employee[locale],
    training: request.training[locale],
    reason: request.reason[locale],
    provider: request.provider?.[locale] ?? "",
  }));
}
