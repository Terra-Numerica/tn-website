"use client";

import { useActionState, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import type { FormState } from "@/actions/types";

/** Formulaire relié à une Server Action : affiche l'erreur ou le message renvoyé, et l'état d'envoi. */
export function ActionForm({
  action,
  children,
  submit,
  variant = "primary",
  className = "",
}: {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  children?: ReactNode;
  submit: string;
  variant?: "primary" | "danger" | "dark";
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const styles = {
    primary: "bg-tn-yellow text-tn-navy hover:bg-[#ffc933]",
    dark: "bg-tn-navy text-white hover:bg-tn-navy-2",
    danger: "bg-[#b42318] text-white hover:bg-[#912018]",
  }[variant];
  return (
    <form action={formAction} className={`grid gap-4 ${className}`} noValidate>
      {children}
      {state?.error && (
        <p role="alert" className="rounded-2xl bg-[#fef3f2] px-4 py-3 text-sm font-medium text-[#b42318] ring-1 ring-[#fecdca]">
          {state.error}
        </p>
      )}
      {state?.message && (
        <p role="status" className="rounded-2xl bg-[#ecfdf3] px-4 py-3 text-sm font-medium text-[#067647] ring-1 ring-[#abefc6]">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={`inline-flex items-center justify-center gap-2 justify-self-start rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-60 ${styles}`}
      >
        {pending && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
        {submit}
      </button>
    </form>
  );
}
