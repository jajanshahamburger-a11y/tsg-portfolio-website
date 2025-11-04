import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Futura Font Family
const futuraSimplexLight = localFont({
  src: "../public/fonts/Futura-Simplex-Light.otf",
  variable: "--font-futura-simplex-light",
  display: "swap",
});

const futuraSimplexRegular = localFont({
  src: "../public/fonts/Futura-Simplex-Regular.otf",
  variable: "--font-futura-simplex-regular",
  display: "swap",
});

const futuraTriplexRegular = localFont({
  src: "../public/fonts/Futura-Triplex-Regular.otf",
  variable: "--font-futura-triplex-regular",
  display: "swap",
});

const futuraTriplexBold = localFont({
  src: "../public/fonts/Futura-Triplex-Bold.otf",
  variable: "--font-futura-triplex-bold",
  display: "swap",
});

// Times Font Family
const timesTriplexRegular = localFont({
  src: "../public/fonts/Times-Triplex-Regular.otf",
  variable: "--font-times-triplex-regular",
  display: "swap",
});

const timesTriplexItalic = localFont({
  src: "../public/fonts/Times-Triplex-Italic-Regular.otf",
  variable: "--font-times-triplex-italic",
  display: "swap",
  style: "italic",
});

const timesDuplexRegular = localFont({
  src: "../public/fonts/Times-Duplex-Regular.otf",
  variable: "--font-times-duplex-regular",
  display: "swap",
});

const timesTriplexBold = localFont({
  src: "../public/fonts/Times-Triplex-Bold.otf",
  variable: "--font-times-triplex-bold",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tia-Simone Gardner",
  description:
    "Tia-Simone Gardner's Personal Website — writing, projects, musings and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${futuraSimplexLight.variable} ${futuraSimplexRegular.variable} ${futuraTriplexRegular.variable} ${futuraTriplexBold.variable} ${timesTriplexRegular.variable} ${timesTriplexItalic.variable} ${timesDuplexRegular.variable} ${timesTriplexBold.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
