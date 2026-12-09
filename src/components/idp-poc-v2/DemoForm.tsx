import { useState, type FormEvent } from "react";
import { useHydrated } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { previewNotice } from "@/components/idp-poc/form-schema";

export const demoSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name.").max(60),
  lastName: z.string().trim().min(1, "Enter your last name.").max(60),
  company: z.string().trim().min(1, "Enter your company.").max(150),
  jobTitle: z.string().trim().max(100),
  email: z.string().trim().email("Enter a valid work email.").max(255),
  phone: z
    .string()
    .trim()
    .max(30, "Enter a phone number with at most 30 characters.")
    .regex(/^[0-9+()\-. ]*$/, "Use only numbers and + ( ) - . or spaces."),
});

const fields = [
  { name: "firstName", label: "First name", required: true, type: "text", autoComplete: "given-name", maxLength: 60 },
  { name: "lastName", label: "Last name", required: true, type: "text", autoComplete: "family-name", maxLength: 60 },
  { name: "company", label: "Company", required: true, type: "text", autoComplete: "organization", maxLength: 150 },
  { name: "jobTitle", label: "Job title", required: false, type: "text", autoComplete: "organization-title", maxLength: 100 },
  { name: "email", label: "Work email", required: true, type: "email", autoComplete: "email", maxLength: 255 },
  { name: "phone", label: "Phone number", required: false, type: "tel", autoComplete: "tel", maxLength: 30 },
] as const;

const points = [
  "Learn how reusable workflow blueprints get each new document process to production faster.",
  "See how rules-based validation and human review catch errors before data reaches your systems.",
  "Discuss testing a custom workflow to solve your specific use case.",
];

export function DemoForm() {
  const hydrated = useHydrated();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = demoSchema.safeParse(Object.fromEntries(new FormData(form)));
    setNotice("");
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const firstKey = Object.keys(next)[0];
      const first = firstKey ? form.elements.namedItem(firstKey) : null;
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    setErrors({});
    setNotice(previewNotice);
  }

  return (
    <section id="request-poc" className="idp-request" tabIndex={-1} aria-labelledby="request-title">
      <div className="fx-shell idp-request-grid">
        <div className="idp-request-copy">
          <h2 id="request-title">Book a live demo with a Foxit expert.</h2>
          <p>See how Foxit IDP can turn your documents into validated data for your business systems.</p>
          <ul>
            {points.map((text) => (
              <li key={text}>
                <Check size={21} />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <form className="idp-form" onSubmit={submit} noValidate>
          <div className="idp-form-top">
            <span>Request a Demo</span>
            <span className="idp-prototype">Prototype form · submissions not connected</span>
          </div>
          <p className="idp-required-note">Fields marked * are required.</p>
          <div className="idp-form-grid">
            {fields.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name}>
                  {field.label}
                  {field.required && " *"}
                </label>
                <Input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  maxLength={field.maxLength}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                />
                {errors[field.name] && (
                  <p id={`${field.name}-error`} className="idp-error">{errors[field.name]}</p>
                )}
              </div>
            ))}
          </div>
          <div className="idp-legal">
            <strong>Internal draft</strong>
            <p>[Privacy/consent copy pending Legal approval]</p>
          </div>
          <Button type="submit" className="idp-cta idp-submit" disabled={!hydrated}>
            Submit
          </Button>
          {notice && <p role="status" className="idp-preview-notice">{notice}</p>}
        </form>
      </div>
    </section>
  );
}
