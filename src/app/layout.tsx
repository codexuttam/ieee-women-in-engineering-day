import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Role Selection | IEEE Women in Engineering Day - Noida International University",
  description: "Select your role to continue to the student or faculty request forms for the Women in Engineering Day (July 7th) at School of Engineering & Technology, NIU.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col font-sans bg-[#050505] text-slate-200 selection:bg-white/10 selection:text-white">
        {children}
      </body>
    </html>
  );
}
