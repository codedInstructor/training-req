import type { Dictionary } from "./en";

export const ar: Dictionary = {
  appName: "طلبات التدريب",
  metaDescription: "طلبات تدريب الموظفين في مكان واحد.",
  switchLanguage: "English",
  home: {
    title: "جميع الطلبات",
    intro: "كل طلبات التدريب التي قدّمها الموظفون، من الأحدث إلى الأقدم.",
    empty: "لا توجد طلبات بهذه الحالة.",
  },
  filter: {
    label: "تصفية حسب الحالة",
    all: "الكل",
  },
  status: {
    pending: "قيد المراجعة",
    approved: "مقبول",
    rejected: "مرفوض",
  },
  fields: {
    employee: "الموظف",
    course: "الدورة",
    submitted: "تاريخ التقديم",
    starts: "بداية الدورة",
    cost: "التكلفة",
    status: "الحالة",
  },
};
