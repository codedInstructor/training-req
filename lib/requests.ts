import type { Locale } from "./i18n";

export type RequestStatus = "pending" | "approved" | "rejected";

type LocalizedText = Record<Locale, string>;

export type TrainingRequest = {
  id: string;
  employee: LocalizedText;
  department: LocalizedText;
  course: LocalizedText;
  provider: LocalizedText;
  submittedOn: string;
  startsOn: string;
  costKwd: number;
  status: RequestStatus;
};

const departments = {
  finance: { en: "Finance", ar: "المالية" },
  hr: { en: "Human Resources", ar: "الموارد البشرية" },
  it: { en: "Information Technology", ar: "تقنية المعلومات" },
  marketing: { en: "Marketing", ar: "التسويق" },
  operations: { en: "Operations", ar: "العمليات" },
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
const requests: TrainingRequest[] = [
  {
    id: "TR-1010",
    employee: { en: "Noor Al-Mithal", ar: "نور المثال" },
    department: departments.it,
    course: { en: "Cloud Security Fundamentals", ar: "أساسيات أمن الحوسبة السحابية" },
    provider: providers.academy,
    submittedOn: "2026-12-22",
    startsOn: "2027-02-07",
    costKwd: 420,
    status: "pending",
  },
  {
    id: "TR-1009",
    employee: { en: "Sami Al-Tajreebi", ar: "سامي التجريبي" },
    department: departments.finance,
    course: { en: "Advanced Excel for Financial Reporting", ar: "إكسل المتقدم لإعداد التقارير المالية" },
    provider: providers.online,
    submittedOn: "2026-12-20",
    startsOn: "2027-01-17",
    costKwd: 95,
    status: "pending",
  },
  {
    id: "TR-1008",
    employee: { en: "Hala Al-Khayali", ar: "هلا الخيالي" },
    department: departments.marketing,
    course: { en: "Content Strategy Workshop", ar: "ورشة استراتيجية المحتوى" },
    provider: providers.institute,
    submittedOn: "2026-12-17",
    startsOn: "2027-01-24",
    costKwd: 180,
    status: "approved",
  },
  {
    id: "TR-1007",
    employee: { en: "Tariq Al-Namouthaj", ar: "طارق النموذج" },
    department: departments.operations,
    course: { en: "Project Management Essentials", ar: "أساسيات إدارة المشاريع" },
    provider: providers.academy,
    submittedOn: "2026-12-14",
    startsOn: "2027-02-14",
    costKwd: 350,
    status: "approved",
  },
  {
    id: "TR-1006",
    employee: { en: "Reem Al-Iftiradi", ar: "ريم الافتراضي" },
    department: departments.hr,
    course: { en: "Interviewing and Hiring Skills", ar: "مهارات المقابلات والتوظيف" },
    provider: providers.institute,
    submittedOn: "2026-12-10",
    startsOn: "2027-01-10",
    costKwd: 140,
    status: "pending",
  },
  {
    id: "TR-1005",
    employee: { en: "Ziad Al-Mithal", ar: "زياد المثال" },
    department: departments.it,
    course: { en: "International Developer Conference", ar: "المؤتمر الدولي للمطورين" },
    provider: providers.online,
    submittedOn: "2026-12-06",
    startsOn: "2027-03-09",
    costKwd: 1250,
    status: "rejected",
  },
  {
    id: "TR-1004",
    employee: { en: "Maya Al-Tajreebi", ar: "مايا التجريبي" },
    department: departments.finance,
    course: { en: "Budget Planning and Forecasting", ar: "تخطيط الميزانية والتنبؤ المالي" },
    provider: providers.academy,
    submittedOn: "2026-12-01",
    startsOn: "2027-01-12",
    costKwd: 275,
    status: "approved",
  },
  {
    id: "TR-1003",
    employee: { en: "Omar Al-Khayali", ar: "عمر الخيالي" },
    department: departments.operations,
    course: { en: "Workplace Safety and First Aid", ar: "السلامة المهنية والإسعافات الأولية" },
    provider: providers.institute,
    submittedOn: "2026-11-26",
    startsOn: "2027-01-05",
    costKwd: 60,
    status: "approved",
  },
  {
    id: "TR-1002",
    employee: { en: "Lina Al-Namouthaj", ar: "لينا النموذج" },
    department: departments.marketing,
    course: { en: "Product Photography", ar: "تصوير المنتجات" },
    provider: providers.online,
    submittedOn: "2026-11-19",
    startsOn: "2026-12-29",
    costKwd: 210,
    status: "rejected",
  },
];

export function getRequests(): TrainingRequest[] {
  return [...requests].sort((a, b) => b.submittedOn.localeCompare(a.submittedOn));
}
