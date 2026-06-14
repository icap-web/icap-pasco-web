"use client";

import {
  useEffect,
  useState,
} from "react";

export default function CarnetDigital() {
  const [usuario,
    setUsuario] =
    useState<any>(null);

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
        Cargando carnet...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-10">

      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden max-w-md w-full">

        {/* HEADER */}
        <div className="bg-[#0B2E59] text-white p-8 text-center">

          <div className="w-24 h-24 rounded-full bg-[#D4AF37] mx-auto mb-4" />

          <h1 className="text-2xl font-bold">
            ILUSTRE COLEGIO DE
            ABOGADOS DE PASCO
          </h1>

          <p className="text-gray-300 mt-2">
            Carnet Digital Institucional
          </p>

        </div>

        {/* DATOS */}
        <div className="p-8 space-y-4">

          <div>
            <p className="text-gray-500 text-sm">
              Nombre Completo
            </p>

            <h2 className="font-bold text-xl">
              {usuario.nombre}
            </h2>
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              DNI
            </p>

            <h2 className="font-bold text-xl">
              {usuario.dni}
            </h2>
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Colegiatura
            </p>

            <h2 className="font-bold text-xl">
              {
                usuario.colegiatura
              }
            </h2>
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Estado
            </p>

            <span
              className={`px-4 py-2 rounded-full font-bold ${
                usuario.estado ===
                "HÁBIL"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {
                usuario.estado
              }
            </span>
          </div>

        </div>

        {/* FOOTER */}
        <div className="bg-[#D4AF37] text-center py-4 font-bold">
          Gestión 2026–2027
        </div>

      </div>

    </main>
  );
}