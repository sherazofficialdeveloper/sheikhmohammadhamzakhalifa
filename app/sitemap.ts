import { MetadataRoute } from "next";
import { PROFILE_DATA } from "@/data/profile";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      priority: 1.0,
      images: PROFILE_DATA.photos.map((photo) => `${SITE_URL}${photo.src}`),
    },
    {
      url: `${SITE_URL}/photos/`,
      priority: 0.8,
      images: PROFILE_DATA.photos.map((photo) => `${SITE_URL}${photo.src}`),
    },
    {
      url: `${SITE_URL}/contact/`,
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/developer/`,
      priority: 0.2,
    },
  ];
}

