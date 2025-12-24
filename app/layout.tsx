import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ดวงดี - ดูดวงออนไลน์",
  description: "แอปดูดวงออนไลน์ครบวงจร ดวงรายวัน ดวงความรัก ดวงการงาน เช็คความเข้ากัน",
  keywords: ["ดูดวง", "ดวงรายวัน", "ราศี", "โหราศาสตร์", "horoscope"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${notoSansThai.variable} font-sans antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
