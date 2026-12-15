import { MetadataRoute } from "next";
import { PROFILE_DATA } from "@/data/profile";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      priority: 1.0,
      images: [
        ...PROFILE_DATA.photos.map((photo) => `${SITE_URL}${photo.src}`),
        ...PROFILE_DATA.work.map((item) => `${SITE_URL}${item.logoSrc}`),
        `${SITE_URL}${PROFILE_DATA.publicServiceImage.src}`,
      ],
    },
    {
      url: `${SITE_URL}/developer`,
      priority: 0.2,
    },
  ];
}

