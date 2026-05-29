import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clínica Dental Rendic | Dentista en Antofagasta",
  description:
    "Clínica dental premium en Av. Antonio Rendic 3718, Antofagasta. Agenda por WhatsApp y recibe atención dental clara, cercana y profesional.",
  openGraph: {
    title: "Clínica Dental Rendic | Antofagasta",
    description:
      "Atención dental humana, moderna y confiable en Av. Antonio Rendic 3718.",
    images: ["/assets/clinic-hero.png"],
    locale: "es_CL",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <body>{children}</body>
    </html>
  );
}
