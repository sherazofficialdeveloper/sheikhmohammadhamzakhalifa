import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PROFILE_DATA } from "@/data/profile";
import { SITE_URL } from "@/data/site";

const contactUrl = `${SITE_URL}/contact/`;
const contactDescription =
  "Contact Sheikh Mohammad Hamza Khalifa for Hamza Motors - HQ business inquiries and public or media inquiries. Public contact options include email and WhatsApp.";

export const metadata: Metadata = {
  title: "Contact Sheikh Mohammad Hamza Khalifa | Hamza Motors - HQ",
  description: contactDescription,
  alternates: {
    canonical: contactUrl,
  },
  openGraph: {
    type: "website",
    title: "Contact Sheikh Mohammad Hamza Khalifa",
    description: contactDescription,
    url: contactUrl,
    siteName: "Sheikh Mohammad Hamza Khalifa",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Contact Sheikh Mohammad Hamza Khalifa",
    description: contactDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${contactUrl}#contact-page`,
      url: contactUrl,
      name: "Contact Sheikh Mohammad Hamza Khalifa",
      description: contactDescription,
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@type": "Thing",
        "@id": `${SITE_URL}/#person`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
      hasPart: {
        "@id": `${contactUrl}#public-inquiries`,
      },
      significantLink: [
        PROFILE_DATA.socials.whatsapp,
        `mailto:${PROFILE_DATA.socials.email}`,
        PROFILE_DATA.socials.facebook,
      ],
    },
    {
      "@type": "ContactPoint",
      "@id": `${contactUrl}#public-inquiries`,
      contactType: "Business and public/media inquiries",
      email: PROFILE_DATA.socials.email,
      telephone: PROFILE_DATA.socials.whatsappPhone,
      url: PROFILE_DATA.socials.whatsapp,
      areaServed: "PK",
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <Navbar />
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="max-w-3xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Official contact information
            </p>
            <h1 className="text-3xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
              Contact Sheikh Mohammad Hamza Khalifa
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              For business inquiries about Hamza Motors - HQ, or public and
              media inquiries, use the public contact options below.
            </p>
          </header>

          <section aria-labelledby="business-inquiries" className="space-y-5">
            <div className="p-5 sm:p-6 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)]">
              <h2
                id="business-inquiries"
                className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]"
              >
                Business Inquiries
              </h2>
              <p className="mt-2 text-base font-medium text-[var(--text-primary)]">
                Hamza Motors - HQ
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Owner &amp; CEO: {PROFILE_DATA.name}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)]">
              <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                Public and Media Inquiries
              </h2>
              <div className="mt-4 space-y-3 text-sm sm:text-base">
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${PROFILE_DATA.socials.email}`}
                    className="font-medium text-[var(--text-primary)] underline underline-offset-4"
                  >
                    {PROFILE_DATA.socials.email}
                  </a>
                </p>
                <p>
                  WhatsApp:{" "}
                  <a
                    href={PROFILE_DATA.socials.whatsapp}
                    className="font-medium text-[var(--text-primary)] underline underline-offset-4"
                  >
                    {PROFILE_DATA.socials.whatsappPhone}
                  </a>
                </p>
                <p>
                  Location:{" "}
                  <span className="font-medium text-[var(--text-primary)]">
                    {PROFILE_DATA.location}
                  </span>
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)]">
              <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                Social Profile
              </h2>
              <p className="mt-3">
                <a
                  href={PROFILE_DATA.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--text-primary)] underline underline-offset-4"
                >
                  Facebook
                </a>
              </p>
            </div>

            <nav aria-label="Related profile pages" className="flex flex-wrap gap-4 text-sm">
              <Link
                href="/"
                className="font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                Sheikh Mohammad Hamza Khalifa profile
              </Link>
              <Link
                href="/photos/"
                className="font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                Photo gallery
              </Link>
            </nav>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}