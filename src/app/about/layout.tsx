import type { Metadata } from "next";

// page.tsx is a client component and can't export metadata, so it lives here.
export const metadata: Metadata = {
  title: "About Vasili Kanakaris, QuickBooks ProAdvisor",
  description:
    "Meet Vasili Kanakaris, the QuickBooks Certified ProAdvisor behind North Shore Bookkeeping: clean books, accurate financials and real communication.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
