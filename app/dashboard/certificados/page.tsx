"use client";

import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";

export default function Certificados() {
  const [usuario, setUsuario] =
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

  const descargarPDF = () => {
    if (!usuario) return;

    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text(
      "ILUSTRE COLEGIO DE ABOGADOS DE PASCO",
      20,
      20
    );

    doc.setFontSize(16);

    doc.text(
      "CONSTANCIA DE HABILIDAD",
      20,
      40
    );

    doc.setFontSize(12);

    doc.text(
      `Nombre: ${usuario.nombre}`,
      20,
      70
    );

    doc.text(
      `DNI: ${usuario.dni}`,
      20,
      80
    );

    doc.text(
      `Colegiatura: ${usuario.colegiatura}`,
      20,
      90
    );

    doc.text(
      `Estado: ${usuario.estado}`,
      20,
      100
    );

    doc.text(
      `Fecha: ${new Date().toLocaleDateString()}`,
      20,
      110
    );

    doc.text(
      "Documento emitido por el sistema institucional ICAP.",
      20,
      140
    );

    doc.save(
      "constancia-habilidad.pdf"
    );
  };

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      <div className="bg-[#0B2E59] text-white rounded-3xl p-8 mb-10">

        <h1 className="text-4xl font-bold">
          Certificados
        </h1>

        <p className="mt-2 text-gray-200">
          Descarga de documentos institucionales
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-10 max-w-xl mx-auto text-center">

        <h2 className="text-2xl font-bold text-[#0B2E59]">
          Constancia de Habilidad
        </h2>

        <p className="text-gray-500 mt-4">
          Descargar certificado PDF del abogado
        </p>

        <button
          onClick={descargarPDF}
          className="mt-8 bg-[#D4AF37] px-8 py-4 rounded-xl font-bold"
        >
          Descargar PDF
        </button>

      </div>

    </main>
  );
}