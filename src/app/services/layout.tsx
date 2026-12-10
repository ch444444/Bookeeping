import type { Metadata } from "next";

// page.tsx is a client component and can't export metadata, so it lives here.
export const metadata: Metadata = {
  title: "Small Business Bookkeeping Services",
  description:
    "Monthly bookkeeping, bank reconciliation, financial statements, sales tax tracking, cleanup and catch-up for small businesses. No long-term contracts.",
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
