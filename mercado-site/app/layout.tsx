import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "SuperMercado - Economia, Qualidade e Praticidade",
  description: "Seu mercado de confiança com os melhores preços, produtos frescos e atendimento rápido. Faça seu pedido online!",
  keywords: "supermercado, mercado, ofertas, promoções, hortifruti, açougue, padaria, delivery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
