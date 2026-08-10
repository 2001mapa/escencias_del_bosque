import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import CarritoDrawer from "../components/CarritoDrawer";
import ScrollIndicator from "../components/ScrollIndicator";
import ScrollBackground from "../components/ScrollBackground";
import { CarritoProvider } from "../context/CarritoContext";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Esencias del Bosque — Oevra",
  description: "Un invernadero al amanecer. Fórmulas botánicas creadas a ritmo lento para calmar la mente, el cuerpo y el espíritu.",
  openGraph: {
    title: "Esencias del Bosque",
    description: "Fórmulas botánicas creadas a ritmo lento.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased overflow-x-hidden">
        <CarritoProvider>
          <ScrollBackground />
          <Navbar />
          <ScrollIndicator />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <CarritoDrawer />
          <Toaster position="bottom-center" />
        </CarritoProvider>
      </body>
    </html>
  );
}
