"use client";

import { useState, type FormEvent } from "react";
import type { z } from "zod";

export function useValidation(schema: z.ZodType) {
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  // Returns true when the form is good to send.
  const validate = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));

    if (result.success) {
      setErrors({});
      return true;
    }

    event.preventDefault();

    const next: Record<string, string> = {};
    for (const issue of result.error.issues) {
      next[String(issue.path[0])] ??= issue.message;
    }
    setErrors(next);

    // Put the cursor in the first field that needs attention.
    const first = form.elements.namedItem(Object.keys(next)[0]);
    if (first instanceof HTMLElement) first.focus();

    return false;
  };

  // Hide a field's message as soon as the visitor edits it.
  const clearError = (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  return { errors, validate, clearError };
}
