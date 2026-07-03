import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ICONTAB - Sistema de Contabilidad",
  description: "Sistema de contabilidad migrado desde Access a Next.js",
};

/**
 * Layout raíz de la aplicación
 * Configura fuentes, metadatos y proveedores globales
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
