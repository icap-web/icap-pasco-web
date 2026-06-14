"use client";

import {
  useEffect,
  useState,
} from "react";

export default function CarnetDigital() {

  const [usuario,
    setUsuario] =
    useState<any>(
      null
    );

  useEffect(() => {

    const data =
      localStorage.getItem(
        "usuarioActual"
      );

    if (data) {

      setUsuario(
        JSON.parse(data)
      );

    }

  }, []);

  if (!usuario) {

    return (
      <main className="min-h-screen flex items-center justify-center">

        <h1 className="text-2xl font-bold">

          No hay sesión iniciada

        </h1>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-10">

      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden w-[420px]">

        {/* HEADER */}
        <div className="bg-[#0B2E59] text-white text-center p-8">

          <h1 className="text-2xl font-bold">

            ICAP

          </h1>

          <p className="text-sm mt-2">

            Carnet Digital

          </p>

        </div>

        {/* FOTO */}
        <div className="flex justify-center mt-8">

          <img
            src={
              usuario.foto ||
              "https://via.placeholder.com/150"
            }
            alt="Foto"
            className="w-40 h-40 rounded-full object-cover border-4 border-[#D4AF37]"
          />

        </div>

        {/* DATOS */}
        <div className="p-8 text-center">

          <h2 className="text-2xl font-bold text-[#0B2E59]">

            {usuario.nombre}

          </h2>

          <p className="mt-4 text-gray-700">

            DNI:
            {" "}
            {usuario.dni}

          </p>

          <p className="text-gray-700">

            Colegiatura:
            {" "}
            {
              usuario.colegiatura
            }

          </p>

          <div
            className={`mt-5 inline-block px-6 py-3 rounded-full font-bold text-white ${
              usuario.estado ===
              "HÁBIL"
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >

            {usuario.estado}

          </div>

        </div>

        {/* BOTONES */}
        <div className="p-8 flex gap-4">

          <a
            href="/dashboard"
            className="flex-1 bg-gray-300 text-center py-3 rounded-xl font-bold"
          >

            Volver

          </a>

          <button
            onClick={() =>
              window.print()
            }
            className="flex-1 bg-[#D4AF37] py-3 rounded-xl font-bold"
          >

            Imprimir

          </button>

        </div>

      </div>

    </main>
  );
}