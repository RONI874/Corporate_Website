"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { sendContactMessage } from "@/app/actions";

const budgetOptions = [
  "Under $25k",
  "$25k – $75k",
  "$75k – $150k",
  "$150k+",
  "Not sure yet",
];

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  company: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(20, "Tell us a bit more — at least 20 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    const result = await sendContactMessage(values);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    setSubmitted(true);
    reset();
  }

  const inputClasses =
    "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-950 placeholder:text-ink-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-ink-800 dark:bg-ink-900 dark:text-white";

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-ink-200 bg-white p-12 text-center dark:border-ink-800 dark:bg-ink-900">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-xl font-semibold text-ink-950 dark:text-white">
          Message sent
        </h3>
        <p className="mt-2 max-w-sm text-sm text-ink-600 dark:text-ink-400">
          Thanks for reaching out. A member of our team will get back to you
          within one business day.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-ink-200 bg-white p-8 dark:border-ink-800 dark:bg-ink-900"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200"
          >
            Full name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Jane Cooper"
            className={inputClasses}
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-brand-600 dark:text-brand-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200"
          >
            Work email
          </label>
          <input
            id="email"
            type="email"
            placeholder="jane@company.com"
            className={inputClasses}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-brand-600 dark:text-brand-400">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200"
          >
            Company{" "}
            <span className="text-ink-400 dark:text-ink-500">(optional)</span>
          </label>
          <input
            id="company"
            type="text"
            placeholder="Company Inc."
            className={inputClasses}
            {...register("company")}
          />
        </div>

        <div>
          <label
            htmlFor="budget"
            className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200"
          >
            Estimated budget{" "}
            <span className="text-ink-400 dark:text-ink-500">(optional)</span>
          </label>
          <select
            id="budget"
            className={cn(inputClasses, "appearance-none")}
            defaultValue=""
            {...register("budget")}
          >
            <option value="" disabled>
              Select a range
            </option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200"
          >
            Project details
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Tell us about your project, timeline, and goals."
            className={cn(inputClasses, "resize-none")}
            {...register("message")}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-brand-600 dark:text-brand-400">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      {serverError && (
        <p
          role="alert"
          className="mt-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        className="mt-7 w-full sm:w-auto"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send message
            <Send className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
