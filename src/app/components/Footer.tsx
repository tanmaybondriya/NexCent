import Image from "next/image";
import Link from "next/link";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact us", href: "/contact" },
  { label: "Pricing", href: "/pricing" },
  { label: "Testimonials", href: "/testimonials" },
];

const supportLinks = [
  { label: "Help center", href: "/help" },
  { label: "Terms of service", href: "/terms" },
  { label: "Legal", href: "/legal" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Status", href: "/status" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#263238" }} className="py-10">
      <div className="container ">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-8">
          {/* ── Col 1: Logo + copyright + socials ── */}
          <div className="flex flex-col gap-4">
            <Link href="/">
              <Image
                src="/LogoWhite.png"
                alt="Nexcent"
                width={132}
                height={20}
                className="object-contain"
              />
            </Link>

            <p
              className="text-sm leading-6"
              style={{ color: "#abbed1", maxWidth: "none" }}
            >
              Copyright © 2020 Landify UI Kit.
              <br />
              All rights reserved
            </p>

            <Image
              src="/Social Links.png"
              alt="Social Links"
              width={122}
              height={22}
              className="object-contain mt-2"
            />
          </div>

          {/* ── Col 2: empty spacer ── */}
          <div className="hidden md:block" />

          {/* ── Col 3: Company ── */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold" style={{ color: "#ffffff" }}>
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "#abbed1" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Support ── */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold" style={{ color: "#ffffff" }}>
              Support
            </h4>
            <ul className="flex flex-col gap-3">
              {supportLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "#abbed1" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 5: Stay up to date ── */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold" style={{ color: "#ffffff" }}>
              Stay up to date
            </h4>
            <div
              className="flex items-center rounded-md overflow-hidden px-3 py-2 gap-2"
              style={{ backgroundColor: "#2e3d45" }}
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: "#abbed1" }}
              />
              <button className="flex-shrink-0">
                <Image
                  src="/send.png"
                  alt="Send"
                  width={18}
                  height={18}
                  className="object-contain"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
