"use client";

import {
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

export default function Login() {

  const router =
    useRouter();

  const [dni,
    setDni] =
    useState("");

  const [colegiatura,
    setColegiatura] =
    useState("");

  const ingresar = () => {

    // ADMIN
    if (
      dni === "admin" &&
      colegiatura === "123456"
    ) {

      localStorage.setItem(
        "adminAuth",
        "true"
      );

      router.push(
        "/admin"
      );

      return;
    }

    // COLEGIADOS
    const data =
      localStorage.getItem(
        "colegiados"
      );

    const colegiados =
      data
        ? JSON.parse(data)
        : [];

    const usuario =
      colegiados.find(
        (item: any) =>
          item.dni === dni &&
          item.colegiatura ===
            colegiatura
      );

    if (!usuario) {

      alert(
        "Datos incorrectos"
      );

      return;
    }

    localStorage.setItem(
      "usuarioActual",
      JSON.stringify(
        usuario
      )
    );

    router.push(
      "/dashboard"
    );
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-10">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md">

        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-[#0B2E59]">
            Acceso Colegiado
          </h1>

          <p className="text-gray-500 mt-2">
            ICAP
          </p>

        </div>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="DNI"
            value={dni}
            onChange={(e) =>
              setDni(
                e.target.value
              )
            }
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="N° Colegiatura"
            value={
              colegiatura
            }
            onChange={(e) =>
              setColegiatura(
                e.target.value
              )
            }
            className="w-full border p-4 rounded-xl"
          />

          <button
            onClick={
              ingresar
            }
            className="w-full bg-[#0B2E59] text-white p-4 rounded-xl font-bold hover:bg-[#123E73] transition"
          >
            Ingresar
          </button>

        </div>

      </div>

    </main>
  );
}