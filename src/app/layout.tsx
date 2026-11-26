import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dev Up — Páginas que impulsionam seus planos",
    template: "%s | Dev Up",
  },
  description:
    "Crie sua landing page de forma simples e profissional sem programação. Ideal para pequenos negócios, MEIs, prestadores de serviços e empreendedores.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-white text-[#07151D] antialiased">{children}</body>
    </html>
  );
}

