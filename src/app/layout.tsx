import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Rubik } from "next/font/google";
import "./globals.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["300","400","500","600","700","800"], style: ["normal","italic"] });

export const metadata: Metadata = {
  title: "DNLab — Daily Nutrition Lab | Mantente Fuerte, Mantente Sano",
  description: "En DNLab tenemos el compromiso de brindar productos con la más alta calidad e innovación que contribuyan de forma directa a la salud y al bienestar de los pacientes.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className={`${rubik.className} antialiased`}>{children}</body>
    </html>
  );
}
