// The original WordPress application form, field for field (same labels and
// required flags, except that the sex question is optional and offers
// "Prefer not to say"). Shared by the form UI and the server-side validation.
export type FieldDef = {
  name: string;
  label: string;
  required: boolean;
  kind: "text" | "email" | "tel" | "textarea" | "radio";
  options?: string[];
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  placeholder?: string;
  spellCheck?: boolean;
};

export const fieldGroups: { legend: string; fields: FieldDef[] }[] = [
  {
    legend: "About you",
    fields: [
      { name: "name", label: "Your Name", required: true, kind: "text", autoComplete: "name" },
      { name: "email", label: "Your Email", required: true, kind: "email", autoComplete: "email" },
      { name: "instagram", label: "Instagram Account", required: false, kind: "text", autoComplete: "off", spellCheck: false, placeholder: "@yourname…" },
      { name: "phone", label: "Mobile or WhatsApp Number", required: false, kind: "tel", autoComplete: "tel" },
      { name: "country", label: "Where are you from?", required: true, kind: "text", autoComplete: "country-name" },
      { name: "age", label: "How old are you?", required: true, kind: "text", inputMode: "numeric" },
      { name: "sex", label: "What is your sex?", required: false, kind: "radio", options: ["Female", "Male", "Prefer not to say"] },
      { name: "referral", label: "How did you hear about us?", required: true, kind: "text" },
    ],
  },
  {
    legend: "Your practice",
    fields: [
      {
        name: "experience",
        label: "How long have you had a daily mysore practice and is it current? Or are you new to the mysore method?",
        required: true,
        kind: "textarea",
      },
      {
        name: "currentPractice",
        label:
          "If you are new to the practice, please explain in detail what your current Ashtanga Yoga practice consists of. If no experience at all with this method, please let us know.",
        required: true,
        kind: "textarea",
      },
      { name: "studyMode", label: "Do you study regularly with a teacher or by yourself?", required: true, kind: "text" },
      {
        name: "teacher",
        label: "Who is your main teacher in this method and what school do you study at?",
        required: true,
        kind: "text",
      },
    ],
  },
  {
    legend: "Your stay",
    fields: [
      { name: "duration", label: "How long do you want to study at AYBRC with Prem and Radha?", required: true, kind: "text" },
      { name: "dates", label: "When would you like to come?", required: true, kind: "text" },
    ],
  },
  {
    legend: "Health",
    fields: [
      { name: "injuries", label: "Are you dealing with any injuries?", required: true, kind: "textarea" },
      { name: "medicalCare", label: "Are you under any medical care?", required: true, kind: "text" },
      { name: "medications", label: "Are you taking any prescribed medications?", required: true, kind: "text" },
      { name: "additional", label: "Additional Information?", required: false, kind: "textarea" },
    ],
  },
];

/** Placed first in the form; prefilled from ?program=. */
export const programField: FieldDef = {
  name: "program",
  label: "Please mention which class / course / workshop that you are interested in",
  required: true,
  kind: "text",
};

export const allFields: FieldDef[] = [programField, ...fieldGroups.flatMap((g) => g.fields)];

export type FormState =
  | { status: "idle" }
  | { status: "success"; name: string }
  | { status: "error"; message: string; fieldErrors?: Record<string, string>; values?: Record<string, string> };
