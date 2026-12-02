import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata("/contact", {
  title: "Contact — Request a Consultation or Demo",
  description:
    "Tell us what you need — medical billing, healthcare software, or both. Our team follows up within one business day.",
});

export default function ContactPage() {
  return (
    <main>
      <Suspense fallback={null}>
        <ContactForm />
      </Suspense>
    </main>
  );
}
