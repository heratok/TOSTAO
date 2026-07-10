import type { Metadata } from "next";
import {
  Playfair_Display,
  DM_Sans,
  Bebas_Neue,
  Poppins,
  Space_Mono,
} from "next/font/google";
import { ThemeProvider } from "@/context/ThemeProvider";
import { AuthBootstrap } from "@/components/AuthBootstrap";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "TOSTAO - Sistema de Gestión",
  description: "Sistema integral de gestión de inventario y ventas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${dmSans.variable} ${bebasNeue.variable} ${poppins.variable} ${spaceMono.variable} antialiased`}
      >
        <ThemeProvider>
          <AuthBootstrap>{children}</AuthBootstrap>
        </ThemeProvider>
      </body>
    </html>
  );
}
