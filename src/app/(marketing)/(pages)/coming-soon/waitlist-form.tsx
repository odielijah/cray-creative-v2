"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useFormspree } from "@/app/(marketing)/hooks/use-formspree";
import { useValidation } from "@/app/(marketing)/hooks/use-validation";
import { waitlistSchema } from "@/app/(marketing)/schemas/form-schemas";
import FormSuccess from "@/app/(marketing)/components/shared/form-success";

const WaitlistForm = () => {
  const { status, errorMessage, handleSubmit } = useFormspree();
  const { errors, validate, clearError } = useValidation(waitlistSchema);

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <FormSuccess
          key="success"
          className="mt-4 min-h-14 gap-2"
          iconClassName="h-5 w-5 sm:h-8 sm:w-8 md:h-7 md:w-7"
          textClassName="text-[clamp(14px,3vw,1.125rem)] tracking-wide text-foreground"
        >
          You&apos;re on the list. We&apos;ll be in touch.
        </FormSuccess>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={(event) => {
            if (validate(event)) handleSubmit(event);
          }}
          onInput={clearError}
          action="https://formspree.io/f/xkjbpgzo"
          method="POST"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mt-4 flex w-full max-w-2xl flex-col gap-3"
        >
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:border-b sm:border-foreground/30 sm:transition-colors sm:focus-within:border-foreground">
            <label className="w-full border-b border-foreground/30 transition-colors focus-within:border-foreground sm:flex-1 sm:border-0">
              <span className="sr-only">Email</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Your email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "waitlist-error" : undefined}
                className="w-full bg-transparent pb-3 pt-2 text-center text-lg outline-none placeholder:text-foreground/35 sm:text-left"
              />
            </label>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="shrink-0 pt-2 text-lg underline underline-offset-2 transition-opacity hover:opacity-60 disabled:opacity-50 sm:pb-3"
            >
              {status === "submitting" ? "Joining..." : "Join the waitlist"}
            </button>
          </div>

          {errors.email && (
            <p
              id="waitlist-error"
              role="alert"
              className="text-sm text-red-500"
            >
              {errors.email}
            </p>
          )}

          {status === "error" && (
            <p className="mt-4 text-lg text-red-500" role="alert">
              {errorMessage}
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
};

export default WaitlistForm;
