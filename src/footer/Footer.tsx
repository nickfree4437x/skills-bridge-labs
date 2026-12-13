import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

// ─── Inline SVG Icons ───

const FacebookIcon = ({ size = 18, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = ({ size = 18, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ size = 18, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// ─── Links Data ───
// These links point to homepage section IDs.
// Ensure the corresponding sections have matching IDs.

const quickLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about-us" },
  { label: "Our Programs", href: "/#programs" },
  { label: "Explore Domains", href: "/#technology-domains" },
];

const exploreLinks = [
  { label: "Who We Empower", href: "/#who-we-serve" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Why Choose us", href: "/#why-skills-bridge-labs" },
  { label: "Contact Us", href: "/#contact-us" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#0D1728] text-white">

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-sky-500/[0.03] blur-[120px]"
      />

      {/* Main Content Area */}
      <div className="mx-auto max-w-[1288px] px-5 pb-10 pt-16 sm:px-8 lg:pt-24">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Brand Section */}
          <div className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-4 lg:items-start lg:text-left">

            {/* Logo */}
            <Link
              href="/"
              className="block transition-transform"
            >
              <Image
                src="/logo.png"
                alt="Skills Bridge Labs"
                width={180}
                height={60}
                className="h-28 md:h-24 w-auto object-contain"
              />
            </Link>

            {/* Description */}
            <p className="mt-6 max-w-sm text-[12px] leading-relaxed text-slate-400 md:text-[13px]">
              Bridging the gap between education and technology through
              awareness, practical learning, and skill development.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-[#0A66C2] hover:text-white hover:shadow-[0_0_15px_rgba(10,102,194,0.4)]"
              >
                <LinkedinIcon size={16} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:shadow-[0_0_15px_rgba(220,39,67,0.4)]"
              >
                <InstagramIcon size={16} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-[#1877F2] hover:text-white hover:shadow-[0_0_15px_rgba(24,119,242,0.4)]"
              >
                <FacebookIcon size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links + Explore */}
          {/* Mobile: side-by-side two columns */}
          {/* Desktop: occupy columns 6–9 */}

          <div className="grid grid-cols-2 gap-5 sm:col-span-2 sm:gap-8 lg:col-span-4 lg:col-start-6">

            {/* Quick Links */}
            <div className="flex flex-col items-start text-left">
              <h3 className="text-[13px] uppercase tracking-wider text-white md:text-[14px]">
                Quick Links
              </h3>

              <div className="mt-6 flex flex-col items-start gap-3.5">
                {quickLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-left text-[12px] text-slate-400 transition-all duration-300 hover:text-sky-400 hover:underline md:text-[13.5px]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Explore */}
            <div className="flex flex-col items-start text-left">
              <h3 className="text-[13px] uppercase tracking-wider text-white md:text-[14px]">
                Explore
              </h3>

              <div className="mt-6 flex flex-col items-start gap-3.5">
                {exploreLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-left text-[12px] text-slate-400 transition-all duration-300 hover:text-sky-400 hover:underline md:text-[13.5px]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* Contact */}
          <div className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-3 lg:col-start-10 lg:items-start lg:text-left">
            <h3 className="text-[13px] uppercase tracking-wider text-white md:text-[14px]">
              Get in Touch
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              {/* Location */}
              <div className="flex items-center gap-3 text-[12px] text-slate-300 md:text-[13.5px]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] text-sky-400">
                  <MapPin size={14} />
                </div>
                Ambala, Haryana, India
              </div>

              {/* Email */}
              <a
                href="mailto:hello@skillsbridgelabs.com"
                className="flex items-center gap-3 text-[12px] text-slate-300 transition-colors hover:text-sky-400 md:text-[13.5px]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] text-sky-400">
                  <Mail size={14} />
                </div>
                <span className="break-all">
                  info.skillsbridgelabs@gmail.com
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+919720375551"
                className="flex items-center gap-3 text-[12px] text-slate-300 transition-colors hover:text-sky-400 md:text-[13.5px]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] text-sky-400">
                  <Phone size={14} />
                </div>
                +91 9720375551
              </a>

            </div>
          </div>

        </div>
      </div>

      {/* Full Width Bottom Bar */}
      <div className="w-full border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1288px] flex-col items-center gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">

          <p className="text-center text-[12px] text-slate-400 sm:text-left md:text-[13px]">
            © 2026 Skills Bridge Labs. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6 sm:justify-end">
            <Link
              href="/privacy-policy"
              className="text-[12px] text-slate-400 transition-colors hover:text-white hover:underline md:text-[13px]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-[12px] text-slate-400 transition-colors hover:text-white hover:underline md:text-[13px]"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}