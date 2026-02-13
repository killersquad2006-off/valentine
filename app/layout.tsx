import type { Metadata } from "next";
import { cormorant, poppins, dancingScript, alexBrush } from "@/lib/fonts";
import NavWrapper from "@/components/navigation/NavWrapper";
import SecretHeart from "@/components/easter-egg/SecretHeart";
import "./globals.css";

export const metadata: Metadata = {
  title: "Our Love Story | Valentine's Day",
  description: "A romantic interactive scrapbook celebrating our journey together",
  keywords: ["love", "valentine", "romance", "scrapbook", "memories"],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💕</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${poppins.variable} ${dancingScript.variable} ${alexBrush.variable} font-body antialiased`}
      >
        <NavWrapper />
        <SecretHeart />
        <main style={{ minHeight: '100vh', paddingTop: '10rem', paddingBottom: '9rem' }} className="md:!pt-44 md:!pb-16">
          {children}
        </main>
      </body>
    </html>
  );
}
