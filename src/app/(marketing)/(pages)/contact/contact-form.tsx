"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { useFormspree } from "@/app/(marketing)/hooks/use-formspree";
import { useValidation } from "@/app/(marketing)/hooks/use-validation";
import { contactSchema } from "@/app/(marketing)/schemas/form-schemas";
import FormSuccess from "@/app/(marketing)/components/shared/form-success";

const FORM_ACTION = "https://formspree.io/f/xdezpkdp";

const INPUTS = [
  { name: "name", type: "text", placeholder: "Name" },
  { name: "email", type: "email", placeholder: "Email" },
];

const fieldClass =
  "w-full border-b border-foreground/30 bg-transparent pb-3 pt-2 text-lg outline-none transition-[border-color] placeholder:text-foreground/35 focus:border-foreground aria-invalid:border-red-500";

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

const FieldError = ({ name, message }: { name: string; message?: string }) =>
  message ? (
    <p id={`${name}-error`} role="alert" className="mt-2 text-sm text-red-500">
      {message}
    </p>
  ) : null;

const ContactForm = () => {
  const { status, errorMessage, handleSubmit } = useFormspree();
  const { errors, validate, clearError } = useValidation(contactSchema);
  const itemVariants = useReducedMotion() ? fade : fadeUp;
  const isSubmitting = status === "submitting";

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <FormSuccess key="success">Message received.</FormSuccess>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={(event) => {
            if (validate(event)) handleSubmit(event);
          }}
          onInput={clearError}
          action={FORM_ACTION}
          method="POST"
          variants={formVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8 text-foreground"
        >
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {INPUTS.map(({ name, type, placeholder }) => (
            <motion.div key={name} variants={itemVariants}>
              <input
                id={name}
                name={name}
                type={type}
                autoComplete={name}
                placeholder={placeholder}
                aria-label={placeholder}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? `${name}-error` : undefined}
                className={fieldClass}
                required
              />
              <FieldError name={name} message={errors[name]} />
            </motion.div>
          ))}

          <motion.div variants={itemVariants}>
            <textarea
              id="message"
              name="message"
              rows={1}
              placeholder="What's your project about?"
              aria-label="Message"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${fieldClass} resize-none`}
              required
            />
            <FieldError name="message" message={errors.message} />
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
