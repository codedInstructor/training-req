import type { Department } from "../departments";
import type { Currency } from "../money";
import type { RequestStatus } from "../requests";

const departments: Record<Department, string> = {
  finance: "Finance",
  hr: "Human Resources",
  it: "Information Technology",
  marketing: "Marketing",
  operations: "Operations",
};

const status: Record<RequestStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

const currencies: Record<Currency, string> = {
  KWD: "KWD",
  USD: "USD",
};

export const en = {
  appName: "Training Requests",
  metaDescription: "Employee training requests in one place.",
  switchLanguage: "العربية",
  departments,
  currencies,
  status,
  home: {
    title: "All requests",
    intro: "Every training request employees have submitted, newest first.",
    submitRequest: "Submit a request",
    chartTitle: "Requests by status",
    empty: "No requests with this status.",
    loading: "Loading requests…",
  },
  loadError: {
    message: "Submitted requests did not load, so some may be missing from this list.",
    retry: "Try again",
  },
  courses: {
    navLabel: "Courses",
    title: "Available courses",
    intro: "Choose a course and register for a seat. Times are Kuwait time.",
    loading: "Loading courses…",
    empty: "There are no upcoming courses right now.",
    loadError: "The courses did not load.",
    seatsLeft: "{left} of {total} left",
    fields: {
      date: "Date",
      time: "Time",
      duration: "Duration",
      location: "Location",
      seats: "Seats",
    },
  },
  registration: {
    open: "Register",
    full: "Course full",
    employee: "Your name",
    department: "Department",
    departmentPlaceholder: "Choose a department",
    submit: "Register",
    submitting: "Registering…",
    cancel: "Cancel",
    close: "Close",
    success: "You are registered for this course.",
    errors: {
      employee: "Enter your name.",
      department: "Choose your department.",
      duplicate: "You are already registered for this course.",
      full: "This course is now full. Choose another course.",
      closed: "Registration for this course is closed.",
      failed: "You were not registered. Check your internet connection, then try again.",
    },
  },
  filter: {
    label: "Filter by status",
    all: "All",
  },
  fields: {
    employee: "Employee",
    training: "Workshop or training",
    reason: "Reason",
    starts: "Start date",
    noStartDate: "Not chosen",
    price: "Price",
    noPrice: "Not given",
    submitted: "Submitted",
    status: "Status",
    noProvider: "No specific provider",
  },
  form: {
    title: "Submit a training request",
    intro: "Tell your manager which training you want and why.",
    employee: "Your name",
    department: "Department",
    departmentPlaceholder: "Choose a department",
    training: "Which workshop or training do you want?",
    startsOn: "When do you want to start?",
    reason: "Why do you want it?",
    hasProvider: "Do you have a specific provider?",
    yes: "Yes",
    no: "No",
    provider: "Provider name",
    price: "How much does the course cost? (optional)",
    currency: "Currency",
    submit: "Submit request",
    submitting: "Submitting…",
    cancel: "Cancel",
    errors: {
      employee: "Enter your name.",
      department: "Choose your department.",
      training: "Enter the workshop or training you want.",
      startsOn: "Choose a start date.",
      startsOnPast: "Choose today or a later date.",
      reason: "Explain why you want this training.",
      hasProvider: "Choose yes or no.",
      provider: "Enter the provider's name.",
      price: "Enter a number, such as 120 or 120.50. USD allows 2 decimal places and KWD allows 3.",
      save: "Your request was not saved. Check your internet connection, then submit again.",
    },
  },
  dayDetails: {
    hijri: "Hijri date",
    hijriEra: "AH",
    dhuhr: "Dhuhr",
    asr: "Asr",
    location: "Prayer times are for Kuwait.",
    loading: "Loading the Hijri date and prayer times…",
    error: "The Hijri date and prayer times did not load. You can still submit your request.",
    retry: "Try again",
  },
  conversion: {
    about: "About",
    source: "Rates by Exchange Rate API",
    loading: "Converting the price…",
    error: "The price could not be converted. You can still submit your request.",
    retry: "Try again",
  },
  success: {
    title: "Request submitted",
    message: "Your request is now in the list as pending.",
    viewAll: "View all requests",
    another: "Submit another request",
  },
};

export type Dictionary = typeof en;
