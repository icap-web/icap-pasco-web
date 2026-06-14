"use client";

import {
  useEffect,
} from "react";

import {
  useRouter,
} from "next/navigation";

export default function AdminPanel() {

  const router =
    useRouter();

  useEffect(() => {

    const admin =
      localStorage.getItem(
        "adminAuth"
      );

    if (!admin) {

      router.push(
        "/login"
      );

    }

  }, []);

  const modules = [
    {
      nombre: "Noticias",
      ruta: "/admin/noticias",
    },

    {
      nombre: "Colegiados",
      ruta: "/admin/colegiados",
    },

    {
      nombre: "Transparencia",
      ruta: "/admin/transparencia",
    },

    {
      nombre: "Eventos",
      ruta: "/admin/eventos",
    },

    {
      nombre: "Certificados",
      ruta: "/admin/certificados",
    },

    {
      nombre: "Pagos",
      ruta: "/admin/pagos",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      {/* HEADER */}
      <div className="bg-[#0B2E59] text-white rounded-3xl p-8 mb-10">

        <h1 className="text-4xl font-bold">
          Panel Administrador ICAP
        </h1>

        <p className="mt-2 text-gray-200">
          Gestión institucional del portal web
        </p>

      </div>

      {/* MODULOS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {modules.map((item) => (

          <div
            key={item.nombre}
            className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition"
          >

            <h2 className="text-2xl font-bold text-[#0B2E59]">
              {item.nombre}
            </h2>

            <p className="text-gray-500 mt-3">
              Administrar módulo de {item.nombre}
            </p>

            <a href={item.ruta}>

              <button className="mt-6 bg-[#D4AF37] px-6 py-3 rounded-xl font-bold hover:scale-105 transition">

                Ingresar

              </button>

            </a>

          </div>

        ))}

      </div>

    </main>
  );
}