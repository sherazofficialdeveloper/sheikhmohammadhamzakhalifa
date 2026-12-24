import { HomePageContent } from "@/components/home-page-content";
import { DEVELOPER_DATA } from "@/data/developer";
import { PROFILE_DATA } from "@/data/profile";
import { SITE_URL } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE_DATA.name,
      description:
        "Sheikh Mohammad Hamza Khalifa is the Owner and Chief Executive Officer of Hamza Motors - HQ and a former Member of the National Assembly of Pakistan. He is based in Islamabad, Pakistan.",
      url: SITE_URL,
      image: `${SITE_URL}${PROFILE_DATA.photos[0].src}`,
      jobTitle: "Owner and Chief Executive Officer",
      worksFor: {
        "@type": "Organization",
        name: PROFILE_DATA.primaryRole,
      },
      hasOccupation: {
        "@type": "Occupation",
        name: PROFILE_DATA.secondaryRole,
        description:
          "Former Member of the National Assembly of Pakistan representing NA-316.",
      },
      homeLocation: {
        "@type": "Place",
        name: PROFILE_DATA.location,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}${PROFILE_DATA.photos[0].src}#image`,
      url: `${SITE_URL}${PROFILE_DATA.photos[0].src}`,
      contentUrl: `${SITE_URL}${PROFILE_DATA.photos[0].src}`,
      name: "Sheikh Mohammad Hamza Khalifa professional portrait",
      description: PROFILE_DATA.photos[0].alt,
      width: PROFILE_DATA.photos[0].width,
      height: PROFILE_DATA.photos[0].height,
      inLanguage: "en",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sheikh Mohammad Hamza Khalifa",
      description:
        "Biography and professional profile of Sheikh Mohammad Hamza Khalifa.",
      inLanguage: "en",
      about: {
        "@id": `${SITE_URL}/#person`,
      },
      creator: {
        "@id": `${DEVELOPER_DATA.profileUrl}#person`,
      },
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Sheikh Mohammad Hamza Khalifa | Biography & Professional Profile",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}${PROFILE_DATA.photos[0].src}#image`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageContent />
    </>
  );
}
