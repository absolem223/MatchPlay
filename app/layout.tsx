import type { Metadata } from "next";
import { Inter, Rubik_Mono_One, Roboto_Flex } from "next/font/google";
import "./globals.css";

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
  title: "MatchPlay - Encontrá tu equipo ideal",
  description: "En MatchPlay, te ayudamos a encontrar compañeros de juego que compartan tu pasión y estilo de juego.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${rubik.variable} ${roboto.variable}`}>
      <body className={`${inter.className} bg-brand-bg text-slate-50 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
