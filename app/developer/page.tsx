import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { DEVELOPER_DATA } from "@/data/developer";
import { SITE_URL } from "@/data/site";

const description =
  "Sheraz Ali Developer is the website developer credited for the Sheikh Mohammad Hamza Khalifa profile website. Contact Sheraz Ali Developer on WhatsApp about a website development project.";

export const metadata: Metadata = {
  title: "Sheraz Ali Developer | Website Developer",
  description,
  authors: [
    {
      name: DEVELOPER_DATA.name,
      url: DEVELOPER_DATA.profileUrl,
    },
  ],
  creator: DEVELOPER_DATA.name,
  alternates: {
    canonical: DEVELOPER_DATA.profileUrl,
  },
  openGraph: {
    type: "profile",
    title: "Sheraz Ali Developer | Website Developer",
    description,
    url: DEVELOPER_DATA.profileUrl,
    siteName: "Sheikh Mohammad Hamza Khalifa",
    locale: "en_US",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Sheraz Ali Developer | Website Developer",
    description,
    images: [],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DEVELOPER_DATA.profileUrl}#person`,
      name: DEVELOPER_DATA.name,
      jobTitle: DEVELOPER_DATA.jobTitle,
      description: DEVELOPER_DATA.jobTitle,
      url: DEVELOPER_DATA.profileUrl,
      telephone: DEVELOPER_DATA.phone,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Website development enquiries",
        telephone: DEVELOPER_DATA.phone,
        url: DEVELOPER_DATA.whatsappUrl,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sheikh Mohammad Hamza Khalifa",
      creator: {
        "@id": `${DEVELOPER_DATA.profileUrl}#person`,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${DEVELOPER_DATA.profileUrl}#profilepage`,
      url: DEVELOPER_DATA.profileUrl,
      name: "Sheraz Ali Developer | Website Developer",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      mainEntity: {
        "@id": `${DEVELOPER_DATA.profileUrl}#person`,
      },
    },
  ],
};

export default function DeveloperPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <header className="w-full border-b border-[var(--card-border)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
            <Link
              href="/"
              className="text-sm font-semibold text-[var(--text-primary)] hover:opacity-80"
            >
              Sheikh Mohammad Hamza Khalifa
            </Link>
          </div>
        </header>

        <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <section className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Website Developer
            </p>
            <h1 className="text-3xl sm:text-4xl font-normal tracking-tight text-[var(--text-primary)]">
              Sheraz Ali Developer
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Sheraz Ali Developer is credited with developing this profile website for Sheikh Mohammad Hamza Khalifa.
            </p>
            <a
              href={DEVELOPER_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)] hover:opacity-90"
            >
              Contact Sheraz Ali Developer on WhatsApp
            </a>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
