"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useFormspree } from "@/app/(marketing)/hooks/use-formspree";

const WaitlistForm = () => {
  const { status, errorMessage, handleSubmit } = useFormspree();

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="mt-4 flex w-full max-w-2xl flex-col gap-2"
          role="status"
        >
          <p className="text-lg font-medium">You&apos;re on the list.</p>
          <p className="text-sm text-foreground/50">
            We&apos;ve received your email. We&apos;ll let you know when we
            launch.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          action="https://formspree.io/f/xkjbpgzo"
          method="POST"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mt-4 flex w-full max-w-2xl flex-col gap-3"
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:border-b sm:border-foreground/30 sm:transition-colors sm:focus-within:border-foreground">
            <label className="w-full border-b border-foreground/30 transition-colors focus-within:border-foreground sm:flex-1 sm:border-0">
              <span className="sr-only">Email</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Your email"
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

          {status === "error" && (
            <p className="text-sm text-red-500" role="alert">
              {errorMessage}
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
};

export default WaitlistForm;
