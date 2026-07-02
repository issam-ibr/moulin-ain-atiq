import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Moulin Ain Atiq – Chellah | Farines & Semoules Premium depuis 1995",
    template: "%s | Moulin Ain Atiq – Chellah",
  },
  description:
    "Leader marocain dans la production de farines et semoules premium. Certifié ISO 22000, HACCP. Farine T45, T55, Semoule Fine – qualité professionnelle depuis 1995 à Chellah, Rabat.",
  keywords: [
    "farine maroc", "semoule maroc", "moulin marocain", "farine premium", "Chellah",
    "Ain Atiq", "farine boulangerie", "farine pâtisserie", "semoule couscous",
    "meunerie maroc", "farine certifiée", "farine halal maroc",
  ],
  authors: [{ name: "Moulin Ain Atiq – Chellah" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://moulin-ain-atiq.ma",
    siteName: "Moulin Ain Atiq – Chellah",
    title: "Moulin Ain Atiq – Chellah | Farines & Semoules Premium",
    description: "Leader marocain dans la production de farines et semoules premium. ISO 22000 certifié. Depuis 1995.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Moulin Ain Atiq – Chellah" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moulin Ain Atiq – Chellah | Farines & Semoules Premium",
    description: "Leader marocain dans la production de farines et semoules premium.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F0" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Moulin Ain Atiq – Chellah",
              description: "Leader marocain dans la production de farines et semoules premium depuis 1995.",
              foundingDate: "1995",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Zone Industrielle Ain Atiq",
                addressLocality: "Chellah",
                addressRegion: "Rabat-Salé-Kénitra",
                addressCountry: "MA",
              },
              telephone: "+212537XXXXXX",
              email: "contact@moulin-ain-atiq.ma",
              url: "https://moulin-ain-atiq.ma",
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
