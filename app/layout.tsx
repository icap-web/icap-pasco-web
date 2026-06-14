import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Ilustre Colegio de Abogados de Pasco",
  description:
    "Portal Institucional del Ilustre Colegio de Abogados de Pasco",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col bg-slate-100`}
      >
        {/* CONTENIDO */}
        <main className="flex-1">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-[#0B2E59] text-white mt-10">
          <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">

            {/* ICAP */}
            <div>
              <h3 className="text-2xl font-bold text-[#D4AF37]">
                ICAP
              </h3>

              <p className="mt-4 text-gray-300 leading-7">
                Ilustre Colegio de Abogados de Pasco.
                Institución comprometida con la ética,
                transparencia y fortalecimiento jurídico.
              </p>
            </div>

            {/* CONTACTO */}
            <div>
              <h3 className="text-xl font-bold text-[#D4AF37] mb-4">
                Contacto
              </h3>

              <p>
                📍 Av. Próceres S/N Yanacancha - Cerro de Pasco
              </p>

              <p className="mt-2">
                📞 063-425478 / 999222123
              </p>

              <p className="mt-2">
                ✉️ icapasco@gmail.com
              </p>
            </div>

            {/* HORARIO */}
            <div>
              <h3 className="text-xl font-bold text-[#D4AF37] mb-4">
                Horario de Atención
              </h3>

              <p>Lunes a Viernes</p>

              <p className="mt-2">
                8:00 AM – 12:00 PM
              </p>

              <p>
                2:00 PM – 6:00 PM
              </p>
            </div>

            {/* ENLACES */}
            <div>
              <h3 className="text-xl font-bold text-[#D4AF37] mb-4">
                Enlaces Institucionales
              </h3>

              <div className="flex flex-col gap-2">
                <a href="/">Inicio</a>

                <a href="/institucional">
                  Institucional
                </a>

                <a href="/autoridades">
                  Autoridades
                </a>

                <a href="/colegiados">
                  Colegiados
                </a>

                <a href="/servicios">
                  Servicios
                </a>

                <a href="/noticias">
                  Noticias
                </a>

                <a href="/transparencia">
                  Transparencia
                </a>

                <a href="/contacto">
                  Contacto
                </a>
              </div>
            </div>

          </div>

<div className="flex gap-6 text-2xl">

  <a
    href="https://www.facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-[#D4AF37] transition"
  >
    <FaFacebookF />
  </a>

  <a
    href="https://www.instagram.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-[#D4AF37] transition"
  >
    <FaInstagram />
  </a>

  <a
    href="https://www.whatsapp.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-[#D4AF37] transition"
  >
    <FaWhatsapp />
  </a>

  <a
    href="https://www.youtube.com"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-[#D4AF37] transition"
  >
    <FaYoutube />
  </a>

</div>

          {/* PARTE INFERIOR */}
<div className="border-t border-white/10">

  <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-5">

    {/* REDES */}
    <div className="flex gap-6 text-2xl">

      <a
        href="https://www.facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#D4AF37] transition"
      >
        <FaFacebookF />
      </a>

      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#D4AF37] transition"
      >
        <FaInstagram />
      </a>

      <a
        href="https://www.whatsapp.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#D4AF37] transition"
      >
        <FaWhatsapp />
      </a>

      <a
        href="https://www.youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#D4AF37] transition"
      >
        <FaYoutube />
      </a>

    </div>

    <div className="text-center">

      <p className="text-sm text-gray-300">
        © 2026–2027 Ilustre Colegio de Abogados de Pasco
      </p>

      <a
        href="https://www.gob.pe/indecopi"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#D4AF37] text-sm hover:underline"
      >
        Libro de Reclamaciones
      </a>

    </div>

  </div>

</div>

</footer>
      </body>
    </html>
  );
}