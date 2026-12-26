import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PROFILE_DATA } from "@/data/profile";
import { SITE_URL } from "@/data/site";

const photosUrl = `${SITE_URL}/photos/`;

export const metadata: Metadata = {
  title: "Sheikh Mohammad Hamza Khalifa Photos | Official Website Photo Gallery",
  description:
    "Browse authentic photographs of Sheikh Mohammad Hamza Khalifa, including professional portraits and public appearances.",
  alternates: {
    canonical: photosUrl,
  },
  openGraph: {
    type: "website",
    title: "Sheikh Mohammad Hamza Khalifa Photos | Official Photo Gallery",
    description:
      "Authentic professional and public photographs of Sheikh Mohammad Hamza Khalifa.",
    url: photosUrl,
    siteName: "Sheikh Mohammad Hamza Khalifa",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}${PROFILE_DATA.photos[0].src}`,
        width: PROFILE_DATA.photos[0].width,
        height: PROFILE_DATA.photos[0].height,
        alt: PROFILE_DATA.photos[0].alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sheikh Mohammad Hamza Khalifa Photos",
    description:
      "Official website photo gallery of Sheikh Mohammad Hamza Khalifa.",
    images: [`${SITE_URL}${PROFILE_DATA.photos[0].src}`],
  },
};

const imageObjects = PROFILE_DATA.photos.map((photo) => ({
  "@type": "ImageObject",
  "@id": `${SITE_URL}${photo.src}#image`,
  url: `${SITE_URL}${photo.src}`,
  contentUrl: `${SITE_URL}${photo.src}`,
  name: photo.caption,
  description: photo.alt,
  width: photo.width,
  height: photo.height,
  inLanguage: "en",
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${photosUrl}#page`,
      url: photosUrl,
      name: "Sheikh Mohammad Hamza Khalifa Photos",
      description:
        "Official photograph gallery of Sheikh Mohammad Hamza Khalifa.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#person`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
      hasPart: imageObjects,
    },
    ...imageObjects,
  ],
};

export default function PhotosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <Navbar />
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <header className="max-w-3xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Official photo gallery
            </p>
            <h1 className="text-3xl sm:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
              Sheikh Mohammad Hamza Khalifa Photos
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Authentic photographs of Sheikh Mohammad Hamza Khalifa, including his professional profile and public appearances.
            </p>
          </header>

          <section aria-label="Sheikh Mohammad Hamza Khalifa photograph gallery">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROFILE_DATA.photos.map((photo, index) => (
                <figure key={photo.id} className="min-w-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card-subtle)]">
                    <img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 360px"
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      className={`absolute inset-0 h-full w-full ${photo.objectFit === "contain" ? "object-contain" : "object-cover object-top"}`}
                    />
                  </div>
                  <figcaption className="mt-2 text-sm text-[var(--text-secondary)]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
