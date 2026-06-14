"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AdminColegiados() {

  const [nombre,
    setNombre] =
    useState("");

  const [dni,
    setDni] =
    useState("");

  const [colegiatura,
    setColegiatura] =
    useState("");

  const [estado,
    setEstado] =
    useState("HÁBIL");

  const [foto,
    setFoto] =
    useState("");

  const [colegiados,
    setColegiados] =
    useState<any[]>([]);

  // CARGAR
  useEffect(() => {

    const data =
      localStorage.getItem(
        "colegiados"
      );

    if (data) {

      setColegiados(
        JSON.parse(data)
      );

    }

  }, []);

  // GUARDAR
  useEffect(() => {

    localStorage.setItem(
      "colegiados",
      JSON.stringify(
        colegiados
      )
    );

  }, [colegiados]);

  // AGREGAR
  const agregarColegiado =
    () => {

      if (
        !nombre ||
        !dni ||
        !colegiatura
      ) {

        alert(
          "Completa todos los campos"
        );

        return;
      }

      const nuevo = {

        nombre,
        dni,
        colegiatura,
        estado,
        foto,

      };

      setColegiados([
        nuevo,
        ...colegiados,
      ]);

      setNombre("");
      setDni("");
      setColegiatura("");
      setEstado(
        "HÁBIL"
      );
      setFoto("");

    };

  // ELIMINAR
  const eliminarColegiado =
    (index: number) => {

      const nuevaLista =
        colegiados.filter(
          (_, i) =>
            i !== index
        );

      setColegiados(
        nuevaLista
      );

    };

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      {/* HEADER */}
      <div className="bg-[#0B2E59] text-white rounded-3xl p-8 mb-10">

        <h1 className="text-4xl font-bold">
          Administrar Colegiados
        </h1>

        <p className="text-gray-200 mt-2">
          Registro de abogados
        </p>

      </div>

      {/* FORMULARIO */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

        <h2 className="text-2xl font-bold mb-5">

          Nuevo Colegiado

        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <input
            placeholder="Nombre Completo"
            value={nombre}
            onChange={(e) =>
              setNombre(
                e.target.value
              )
            }
            className="border p-4 rounded-xl"
          />

          <input
            placeholder="DNI"
            value={dni}
            onChange={(e) =>
              setDni(
                e.target.value
              )
            }
            className="border p-4 rounded-xl"
          />

          <input
            placeholder="N° Colegiatura"
            value={
              colegiatura
            }
            onChange={(e) =>
              setColegiatura(
                e.target.value
              )
            }
            className="border p-4 rounded-xl"
          />

          <input
            placeholder="URL de Foto"
            value={foto}
            onChange={(e) =>
              setFoto(
                e.target.value
              )
            }
            className="border p-4 rounded-xl"
          />

          <select
            value={estado}
            onChange={(e) =>
              setEstado(
                e.target.value
              )
            }
            className="border p-4 rounded-xl"
          >

            <option>
              HÁBIL
            </option>

            <option>
              INHÁBIL
            </option>

          </select>

        </div>

        <button
          onClick={
            agregarColegiado
          }
          className="mt-6 bg-[#D4AF37] px-8 py-4 rounded-xl font-bold"
        >

          Registrar Colegiado

        </button>

      </div>

      {/* LISTA */}
      <div className="space-y-5">

        {colegiados.map(
          (
            item,
            index
          ) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8"
            >

              {item.foto && (

                <img
                  src={item.foto}
                  alt={item.nombre}
                  className="w-32 h-32 object-cover rounded-2xl mb-5"
                />

              )}

              <h2 className="font-bold text-2xl text-[#0B2E59]">

                {item.nombre}

              </h2>

              <p>
                DNI: {item.dni}
              </p>

              <p>
                Colegiatura:
                {" "}
                {
                  item.colegiatura
                }
              </p>

              <p>
                Estado:
                {" "}
                {
                  item.estado
                }
              </p>

              <button
                onClick={() =>
                  eliminarColegiado(
                    index
                  )
                }
                className="mt-4 bg-red-500 text-white px-5 py-2 rounded-xl"
              >

                Eliminar

              </button>

            </div>

          )
        )}

      </div>

    </main>
  );
}