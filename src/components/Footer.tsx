import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="py-12 px-6 lg:px-8 border-t"
      style={{
        backgroundColor: "var(--pine)",
        color: "var(--paper-on-pine)",
        borderTopColor: "color-mix(in srgb, var(--paper-on-pine) 12%, transparent)",
      }}
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto">
        {/* Main footer row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left: brand + contact */}
          <div className="flex flex-col gap-3">
            <p
              className="font-display text-base"
              style={{ color: "var(--paper-on-pine)" }}
            >
              Counterside · On your side of the table.
            </p>
            <div
              className="font-body text-sm flex flex-col gap-1"
              style={{ color: "color-mix(in srgb, var(--paper-on-pine) 65%, transparent)" }}
            >
              <p>
                Email:{" "}
                <a
                  href="mailto:hello@counterside.co.uk"
                  className="hover:text-accent underline underline-offset-4 decoration-transparent hover:decoration-accent transition-colors duration-150"
                  style={{ color: "inherit" }}
                >
                  [EMAIL PLACEHOLDER]
                </a>
              </p>
              <p>
                LinkedIn:{" "}
                <a
                  href="#"
                  className="hover:text-accent underline underline-offset-4 decoration-transparent hover:decoration-accent transition-colors duration-150"
                  style={{ color: "inherit" }}
                  aria-label="Counterside on LinkedIn (placeholder)"
                >
                  [URL PLACEHOLDER]
                </a>
              </p>
            </div>
          </div>

          {/* Right: legal/nav */}
          <div className="md:text-right flex flex-col gap-3">
            <p
              className="font-body text-sm"
              style={{ color: "color-mix(in srgb, var(--paper-on-pine) 65%, transparent)" }}
            >
              © 2026 Counterside. [Legal entity name TBC]
            </p>
            <div
              className="font-body text-sm flex gap-6 md:justify-end"
              style={{ color: "color-mix(in srgb, var(--paper-on-pine) 55%, transparent)" }}
            >
              <Link
                href="/privacy"
                className="hover:text-paper-on-pine underline underline-offset-4 decoration-transparent hover:decoration-paper-on-pine transition-colors duration-150"
                style={{ color: "inherit" }}
              >
                Privacy Policy
              </Link>
              <Link
                href="/cookies"
                className="hover:text-paper-on-pine underline underline-offset-4 decoration-transparent hover:decoration-paper-on-pine transition-colors duration-150"
                style={{ color: "inherit" }}
              >
                Cookie Notice
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom disclaimer */}
        <div
          className="pt-6 border-t"
          style={{ borderTopColor: "color-mix(in srgb, var(--paper-on-pine) 12%, transparent)" }}
        >
          <p
            className="font-label text-xs leading-relaxed max-w-2xl"
            style={{
              color: "color-mix(in srgb, var(--paper-on-pine) 40%, transparent)",
              fontSize: "0.6875rem",
            }}
          >
            Counterside is an independent marketing consultancy. All opinions and recommendations
            are made on the basis of the information available at the time of engagement.
            Counterside is not affiliated with any marketing agency or media buyer.
            [Registered company details TBC]
          </p>
        </div>
      </div>
    </footer>
  );
}
