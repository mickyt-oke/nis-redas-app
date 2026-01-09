import type { Metadata } from 'next'

export const siteConfig = {
  name: "NIS REDAS",
  title: "NIS REDAS - Nigeria Immigration Service Reporting Dashboard and Archiving System",
  description: "Official reporting dashboard and document archiving system for the Nigeria Immigration Service. Streamline operations, manage documents, and generate comprehensive reports across all directorates.",
  url: "https://redas.immigration.gov.ng",
  ogImage: "/nis-logo.png",
  keywords: [
    "Nigeria Immigration Service",
    "NIS",
    "REDAS",
    "Immigration Reports",
    "Document Management",
    "Government Dashboard",
    "Immigration Analytics",
    "Border Management",
    "Passport Services",
    "Visa Processing",
    "Immigration Data"
  ],
  authors: [
    {
      name: "Nigeria Immigration Service",
      url: "https://immigration.gov.ng",
    },
  ],
  creator: "Nigeria Immigration Service IT Department",
  publisher: "Federal Government of Nigeria",
  category: "Government Services",
}

export const defaultMetadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  publisher: siteConfig.publisher,
  category: siteConfig.category,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@NigeriaImmigration",
    site: "@NigeriaImmigration",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/nis-logo.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  manifest: "/manifest.json",
  robots: {
    index: false, // Government internal system
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}
