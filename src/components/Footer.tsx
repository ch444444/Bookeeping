import Link from "next/link";
import TrackedContactLink from "@/components/TrackedContactLink";
import ProAdvisorBadge from "@/components/ProAdvisorBadge";

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-text-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row flex-wrap items-center justify-center gap-10 md:gap-16">
          {/* Logo */}
          <img
            src="/logo.svg"
            alt="North Shore Bookkeeping"
            className="h-16 md:h-20 w-auto brightness-0 invert"
          />

          {/* QuickBooks Certified ProAdvisor Badge */}
          <ProAdvisorBadge />

          {/* Nav Links (no heading) */}
          <ul className="space-y-3 text-center">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Contact Info */}
          <div className="text-center">
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 font-[family-name:var(--font-heading)]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <TrackedContactLink
                  kind="phone"
                  href="tel:+18473051323"
                  className="hover:text-primary transition-colors"
                >
                  (847) 305-1323
                </TrackedContactLink>
              </li>
              <li>
                <TrackedContactLink
                  kind="email"
                  href="mailto:vasili@northshorebookkeeping.com"
                  className="hover:text-primary transition-colors"
                >
                  vasili@northshorebookkeeping.com
                </TrackedContactLink>
              </li>
              <li>Chicago, Illinois</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} North Shore Bookkeeping. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
