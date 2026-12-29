import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/themeprovider";
import Footer from "@/components/Footer";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Webkitter: a testnet wallet for Solana and Ethereum",
  description: "Generate and import Solana and Ethereum wallets in the browser. Testnet only.",
  icons: [
    {
      rel: "icon",
      type: "image/png",
      url: "/logo.png",
    },
  ],
  openGraph: {
    title: "Webkitter: a testnet wallet for Solana and Ethereum",
    description: "Generate and import Solana and Ethereum wallets in the browser. Testnet only.",
    url: "https://webkitter.vercel.app",
    siteName: "Webkitter",
    images: [
      {
        url: "/ogg.png", 
        width: 1200,
        height: 630,
        alt: "Webkitter: a testnet wallet for Solana and Ethereum",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webkitter: a testnet wallet for Solana and Ethereum",
    description: "Generate and import Solana and Ethereum wallets in the browser. Testnet only.",
    images: ["/ogg.png"], 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
