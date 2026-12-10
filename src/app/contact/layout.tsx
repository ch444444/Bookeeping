import type { Metadata } from "next";

// page.tsx is a client component and can't export metadata, so it lives here.
export const metadata: Metadata = {
  title: "Contact & Free Consultation",
  description:
    "Call (847) 305-1323 or send a message to schedule a free bookkeeping consultation with North Shore Bookkeeping.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
