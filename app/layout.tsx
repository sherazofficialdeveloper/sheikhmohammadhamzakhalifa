
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-context";
import { DEVELOPER_DATA } from "@/data/developer";
import { PROFILE_DATA } from "@/data/profile";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: "Sheikh Mohammad Hamza Khalifa | Biography, Hamza Motors & Professional Profile",

  description:
    "Discover Sheikh Mohammad Hamza Khalifa, Owner & CEO of Hamza Motors - HQ and former Member of the National Assembly of Pakistan. Explore his biography, professional background, education and public profile.",

  authors: [
    {
      name: "Sheikh Mohammad Hamza Khalifa",
      url: SITE_URL,
    },
  ],

  creator: DEVELOPER_DATA.name,
  publisher: "Sheikh Mohammad Hamza Khalifa",

  alternates: {
    canonical: SITE_URL,
  },

  // Google Search Console Verification
  verification: {
    google: "Mhw5UozwK2qC7_hutZL5Vp0-FSchkPSymUbMEVJGxUY",
  },

  openGraph: {
    type: "profile",

    title:
      "Sheikh Mohammad Hamza Khalifa | Biography & Professional Profile",

    description:
      "Sheikh Mohammad Hamza Khalifa is Owner & CEO of Hamza Motors - HQ and a former Member of the National Assembly of Pakistan.",

    url: SITE_URL,
    siteName: "Sheikh Mohammad Hamza Khalifa",
    locale: "en_US",

    images: [
      {
        url: PROFILE_DATA.photos[0].src,
        width: 520,
        height: 650,
        alt: PROFILE_DATA.photos[0].alt,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Sheikh Mohammad Hamza Khalifa | Biography & Professional Profile",

    description:
      "Owner & CEO of Hamza Motors - HQ and former Member of the National Assembly of Pakistan.",

    images: [PROFILE_DATA.photos[0].src],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          href={PROFILE_DATA.photos[0].src}
          imageSrcSet={PROFILE_DATA.photos[0].srcSet}
          imageSizes="(max-width: 1024px) 33vw, 360px"
          type="image/webp"
        />
      </head>

      <body className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] antialiased transition-colors duration-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
