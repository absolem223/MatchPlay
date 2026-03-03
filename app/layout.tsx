import type { Metadata } from "next";
import { Inter, Rubik_Mono_One, Roboto_Flex } from "next/font/google";
import "./globals.css";
import { LayoutWrapper } from "@/components/LayoutWrapper";

const inter = Inter({ subsets: ["latin"] });
const rubik = Rubik_Mono_One({
  weight: "400",
  subsets: ["latin"],
  variable: '--font-rubik'
});
const roboto = Roboto_Flex({
  subsets: ["latin"],
  variable: '--font-roboto'
});

export const metadata: Metadata = {
  title: "MatchPlay Hub - Neural Esports Platform",
  description: "Encontrá tu equipo ideal y gestiona tu carrera profesional en MatchPlay.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${rubik.variable} ${roboto.variable} scrollbar-hide`}>
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body className={`${inter.className} bg-brand-bg text-slate-50 min-h-screen overflow-x-hidden`}>
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
