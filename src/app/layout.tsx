import type { Metadata } from "next";
import { Inter, Poppins, Oswald, Bebas_Neue } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-alt",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const oswald = Oswald({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gympro.com"),
  title: "Gym Pro - Premium Fitness Membership | Transform Your Body & Mind",
  description: "Experience premium fitness with state-of-the-art equipment, expert trainers, and flexible membership plans. Join Gym Pro today and start your transformation journey!",
  keywords: ["gym", "fitness", "membership", "personal training", "group classes", "yoga", "crossfit", "strength training", "cardio", "wellness", "health", "jakarta gym", "premium fitness"],
  authors: [{ name: "Gym Pro Team" }],
  creator: "Gym Pro",
  publisher: "Gym Pro",
  robots: "index, follow",
  openGraph: {
    title: "Gym Pro - Premium Fitness Membership",
    description: "Transform your body and mind with our premium fitness experience. State-of-the-art equipment, expert trainers, and flexible membership plans.",
    url: "https://gympro.com",
    siteName: "Gym Pro",
    type: "website",
    locale: "en_ID",
    images: [
      {
        url: "/images/og-gympro.jpg",
        width: 1200,
        height: 630,
        alt: "Gym Pro - Premium Fitness Center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gym Pro - Premium Fitness Membership",
    description: "Transform your body and mind with our premium fitness experience.",
    images: ["/images/og-gympro.jpg"],
  },
  alternates: {
    canonical: "https://gympro.com",
  },
  other: {
    "twitter:creator": "@gympro",
    "twitter:site": "@gympro",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        {/* Google Tag Manager */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_TRACKING_ID');
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} ${oswald.variable} ${bebasNeue.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
