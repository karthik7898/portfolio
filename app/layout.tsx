import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://karthikeyachukka.vercel.app"),
  title: {
    default: "Karthikeya Chukka — Full Stack Developer",
    template: "%s | Karthikeya Chukka",
  },
  description:
    "Full Stack Developer building scalable web applications, startup products, and modern digital experiences with React, Next.js, Spring Boot, and Node.js.",
  keywords: [
    "Karthikeya Chukka",
    "Full Stack Developer",
    "Java Developer",
    "React Developer",
    "Spring Boot",
    "Hyderabad",
  ],
  authors: [{ name: "Karthikeya Chukka" }],
  openGraph: {
    title: "Karthikeya Chukka — Full Stack Developer",
    description: "Building scalable products and modern digital experiences.",
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Karthikeya Chukka",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthikeya Chukka — Full Stack Developer",
    description: "Building scalable products and modern digital experiences.",
    images: ["/opengraph-image"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${display.variable}`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
