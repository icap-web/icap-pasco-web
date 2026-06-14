"use client";

import Image from "next/image";


import { FaBars } from "react-icons/fa";

import {
  useEffect,
  useState,
} from "react";


function NoticiasHome() {
  const [noticias,
    setNoticias] =
    useState<any[]>([]);

  useEffect(() => {
    const data =
      localStorage.getItem(
        "noticias"
      );

    if (data) {
      setNoticias(
        JSON.parse(data)
      );
    }
  }, []);

  return (
    <div className="grid md:grid-cols-3 gap-8">

      {noticias.length ===
      0 ? (
        <div>
          No hay noticias
          publicadas
        </div>
      ) : (
        noticias.map(
          (
            item,
            index
          ) => (
            <div
              key={index}
              className="bg-slate-50 rounded-3xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-[#0B2E59]">
                {
                  item.titulo
                }
              </h3>

              <p className="text-gray-500 mt-2">
                {
                  item.fecha
                }
              </p>

              <p className="mt-4 text-gray-700">
                {
                  item.descripcion
                }
              </p>
            </div>
          )
        )
      )}

    </div>
  );
}
export default function Home() {

  const [menuOpen, setMenuOpen] =
    useState(false);
  return (
    <main>

      {/* HEADER */}
      <header className="bg-[#0B2E59] text-white py-3">
        <div className="max-w-7xl mx-auto px-5 flex justify-between text-sm">

          <span>
            Av. Próceres S/N Yanacancha - Cerro de Pasco
          </span>

          <div className="flex gap-6">
            <span>063-425478</span>
            <span>icapasco@gmail.com</span>
          </div>

        </div>
      </header>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">

          <div>
            <h1 className="font-bold text-[#0B2E59] text-xl">
              ILUSTRE COLEGIO DE ABOGADOS DE PASCO
            </h1>

            <p className="text-sm text-gray-500">
              Gestión 2026–2027
            </p>
          </div>

<button
  className="md:hidden text-2xl text-[#0B2E59]"
  onClick={() =>
    setMenuOpen(!menuOpen)
  }
>
  <FaBars />
</button>

          <div className="hidden md:flex gap-8 font-semibold text-[#0B2E59] items-center">

            <a href="/">Inicio</a>

            <a href="/institucional">
              Institucional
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

{menuOpen && (

  <div className="md:hidden bg-white shadow-lg px-6 py-5 flex flex-col gap-4 text-[#0B2E59] font-semibold">

    <a href="/">
      Inicio
    </a>

    <a href="/institucional">
      Institucional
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

)}

      </nav>

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#0B2E59] to-[#123F78] text-white py-28">

        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-14 items-center">

          <div>

<Image
  src="/images/escudo-icap.png"
  alt="Escudo ICAP"
  width={130}
  height={130}
  className="mb-6"
/>

            <h2 className="text-5xl font-bold leading-tight">
              ILUSTRE COLEGIO DE
              ABOGADOS DE PASCO
            </h2>

            <p className="mt-6 text-lg text-gray-200 leading-8">
              Institución comprometida con la ética,
              la capacitación jurídica y el fortalecimiento
              institucional del abogado pasqueño.
            </p>

            <div className="flex gap-5 mt-8">

              <a
                href="/colegiados"
                className="bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300"
              >
                Consulta Colegiados
              </a>

              <a
                href="/login"
                className="border border-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-[#0B2E59] transition duration-300"
              >
                Iniciar Sesión
              </a>

            </div>

          </div>

          <div className="relative">

  <Image
    src="/images/grupal.jpg"
    alt="Foto Institucional ICAP"
    width={800}
    height={600}
    className="rounded-[35px] shadow-[0_25px_60px_rgba(0,0,0,0.35)] object-cover border-4 border-white/20"
  />

  <div className="absolute bottom-6 left-6 bg-[#0B2E59]/90 text-white p-5 rounded-2xl">

    <p className="text-[#D4AF37] font-bold text-sm uppercase">
      Gestión Institucional
    </p>

    <h3 className="font-bold text-xl">
      Ilustre Colegio de Abogados de Pasco
    </h3>

  </div>

</div>

        </div>

      </section>

{/* MENSAJE DEL DECANO */}
<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-14 items-center">

    <div className="flex justify-center">

      <Image
        src="/images/decano.png"
        alt="Decano ICAP"
        width={430}
        height={550}
        className="rounded-[30px] shadow-2xl object-cover"
      />

    </div>

    <div>

      <p className="text-[#D4AF37] font-bold uppercase tracking-[4px]">
        Mensaje del Decano
      </p>

      <h2 className="text-5xl font-bold text-[#0B2E59] mt-4 leading-tight">
        Bienvenidos al Portal Institucional
      </h2>

      <h3 className="text-2xl font-semibold text-[#0B2E59] mt-5">
        Dr. Cesar Samuel Castillo Garavito
      </h3>

      <p className="text-gray-600 mt-8 text-lg leading-8">

        Bienvenidos al portal institucional del
        Ilustre Colegio de Abogados de Pasco.
        Nuestro compromiso es fortalecer la ética,
        la transparencia y la excelencia profesional,
        impulsando una institución moderna al servicio
        de nuestros agremiados y de la sociedad.

      </p>

    </div>

  </div>

</section>

      {/* SERVICIOS */}
      <section className="py-24 bg-slate-100">

        <div className="max-w-7xl mx-auto px-5">

          <h2 className="text-4xl font-bold text-center text-[#0B2E59] mb-14">
            Servicios Institucionales
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <a
              href="/colegiados"
              className="bg-white/90 backdrop-blur-md p-10 rounded-[30px] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center border border-slate-200"
            >
              <h3 className="font-bold text-xl text-[#0B2E59]">
                Consulta Colegiados
              </h3>
            </a>

            <a
              href="/dashboard/habilidad"
              className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition text-center"
            >
              <h3 className="font-bold text-xl text-[#0B2E59]">
                Estado de Habilidad
              </h3>
            </a>

            <a
              href="/dashboard/carnet"
              className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition text-center"
            >
              <h3 className="font-bold text-xl text-[#0B2E59]">
                Carnet Digital
              </h3>
            </a>

            <a
              href="/dashboard/certificados"
              className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition text-center"
            >
              <h3 className="font-bold text-xl text-[#0B2E59]">
                Certificados
              </h3>
            </a>

          </div>

        </div>

      </section>
{/* NOTICIAS */}
<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-5">

    <h2 className="text-4xl font-bold text-center text-[#0B2E59] mb-14">
      Noticias Institucionales
    </h2>

    <NoticiasHome />

  </div>

</section>
    </main>
  );
}