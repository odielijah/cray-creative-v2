"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { useFormspree } from "@/app/(marketing)/hooks/use-formspree";

const FORM_ACTION = "https://formspree.io/f/xdezpkdp";

const INPUTS = [
  { name: "name", type: "text", placeholder: "Name" },
  { name: "email", type: "email", placeholder: "Email" },
];

const fieldClass =
  "w-full border-b border-foreground/30 bg-transparent pb-3 pt-2 text-lg outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground";

const formVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.42 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const SuccessMessage = () => (
  <motion.div
    key="success"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col gap-3"
    role="status"
  >
    <p className="text-xl font-medium">Message received.</p>
    <p className="text-foreground/50">
      Thanks for reaching out. We&apos;ll get back to you as soon as possible.
    </p>
  </motion.div>
);

const ContactForm = () => {
  const { status, errorMessage, handleSubmit } = useFormspree();
  const itemVariants = useReducedMotion() ? fade : fadeUp;
  const isSubmitting = status === "submitting";

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <SuccessMessage key="success" />
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          action={FORM_ACTION}
          method="POST"
          variants={formVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8 text-foreground"
        >
          {INPUTS.map(({ name, type, placeholder }) => (
            <motion.div key={name} variants={itemVariants}>
              <input
                id={name}
                name={name}
                type={type}
                autoComplete={name}
                placeholder={placeholder}
                aria-label={placeholder}
                className={fieldClass}
                required
              />
            </motion.div>
          ))}

          <motion.div variants={itemVariants}>
            <textarea
              id="message"
              name="message"
              rows={1}
              placeholder="What's your project about?"
              aria-label="Message"
              className={`${fieldClass} resize-none`}
              required
            />
          </motion.div>

          {status === "error" && (
            <p className="text-sm text-red-500" role="alert">
              {errorMessage}
            </p>
          )}

          <motion.button
            variants={itemVariants}
            type="submit"
            disabled={isSubmitting}
            className="w-fit text-lg underline underline-offset-2 transition-opacity disabled:opacity-50"
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
};

export default ContactForm;
