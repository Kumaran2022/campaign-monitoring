import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Sidemenu from "./components/Sidemenu";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Campaign Monitoring",
  description: "To monitor the campaign",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex w-full h-screen overflow-hidden ">
          <Sidemenu />
          <div className="flex-1 overflow-auto">
            <Header />
            <div className="page-transition-fade-in">
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
