import type { Metadata } from "next";

import ContactForm from "./contact-form";
import { ContactInfo, ContactHeading } from "./contact-info";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Say hello to Cray Creative. Email us or send a message about your project.",
};

const ContactPage = () => {
  return (
    <div className="max-w-page mx-auto flex min-h-[calc(100svh-7.5rem)] flex-col justify-center pb-16">
      <section>
        <ContactHeading />

        <div className="grid gap-16 pt-8 md:grid-cols-2 md:gap-20 md:pt-16">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
