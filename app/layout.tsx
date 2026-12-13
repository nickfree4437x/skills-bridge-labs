
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/src/Navbar/Navbar";
import Footer from "@/src/footer/Footer";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skills Bridge Labs",
  description:
    "Explore technology learning, AI awareness programs and practical workshops with Skills Bridge Labs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />

        {children}

        <Footer />

        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#121E30",
              color: "#FFFFFF",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              padding: "14px 18px",
            },
            success: {
              iconTheme: {
                primary: "#34D399",
                secondary: "#121E30",
              },
            },
            error: {
              iconTheme: {
                primary: "#F87171",
                secondary: "#121E30",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
