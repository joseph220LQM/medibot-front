import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { crearSala } from "../services/api";
import { useSala } from "../context/SalaContext";

// BodyMap.jsx
// Componente SVG interactivo que representa un cuerpo humano simple
// Zonas clicables: cabeza, pecho, brazo-izq, brazo-der, pierna-izq, pierna-der, espalda
// Uso: colocarlo en /src/components y llamarlo desde Home.jsx

export default function BodyMap() {
  const zonas = [
    { id: "cabeza", label: "Cabeza" },
    { id: "pecho", label: "Pecho" },
    { id: "espalda", label: "Espalda" },
    { id: "brazo-izq", label: "Brazo izquierdo" },
    { id: "brazo-der", label: "Brazo derecho" },
    { id: "pierna-izq", label: "Pierna izquierda" },
    { id: "pierna-der", label: "Pierna derecha" },
  ];

  const [hover, setHover] = useState(null);
  const [loadingZone, setLoadingZone] = useState(null);
  const { setSala } = useSala();
  const { user } = useUser();
  const navigate = useNavigate();

  const handleClickZone = async (zoneId) => {
    if (!user) return; // shouldn't happen si Clerk está enrutado correctamente
    try {
      setLoadingZone(zoneId);
      const res = await crearSala(user.id, zoneId, user.firstName || user.fullName || "Usuario");
      // estructura de sala que usamos en el contexto (coherente con el backend)
      setSala({
        sessionId: res.sessionId,
        dolor: zoneId,
        nombre: user.firstName || user.fullName || "Usuario",
        mensajes: [{ role: "bot", text: res.respuesta }],
      });
      navigate("/chat");
    } catch (err) {
      console.error("Error creando sala:", err);
      alert("No se pudo crear la sala. Revisa la consola o inténtalo de nuevo.");
    } finally {
      setLoadingZone(null);
    }
  };

  // Mapa de paths SVG simplificados. Puedes reemplazarlos por un SVG más detallado después.
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white to-gray-100 p-6">
      <h2 className="text-2xl font-semibold mb-4">Toca la parte del cuerpo que te duele</h2>

      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 200 420"
            className="w-64 h-auto select-none"
            role="img"
            aria-label="Mapa corporal interactivo"
          >
            {/* Cabeza */}
            <g
              onMouseEnter={() => setHover("cabeza")}
              onMouseLeave={() => setHover(null)}
              onClick={() => handleClickZone("cabeza")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClickZone("cabeza")}
              aria-label="Cabeza"
              className="cursor-pointer"
            >
              <ellipse
                cx="100"
                cy="50"
                rx="28"
                ry="28"
                className={`transition-all duration-150 ${
                  hover === "cabeza" ? "opacity-95" : "opacity-80"
                }`}
                fill={hover === "cabeza" ? "#60A5FA" : "#93C5FD"}
              />
            </g>

            {/* Torso (pecho) */}
            <g
              onMouseEnter={() => setHover("pecho")}
              onMouseLeave={() => setHover(null)}
              onClick={() => handleClickZone("pecho")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClickZone("pecho")}
              aria-label="Pecho"
              className="cursor-pointer"
            >
              <rect
                x="64"
                y="88"
                width="72"
                height="90"
                rx="16"
                fill={hover === "pecho" ? "#60A5FA" : "#BFDBFE"}
                className="transition-all duration-150"
              />
            </g>

            {/* Espalda - área trasera representada como una forma traslapada */}
            <g
              onMouseEnter={() => setHover("espalda")}
              onMouseLeave={() => setHover(null)}
              onClick={() => handleClickZone("espalda")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClickZone("espalda")}
              aria-label="Espalda"
              className="cursor-pointer"
            >
              <path
                d="M64 130 C100 110, 100 110, 136 130 L136 160 C100 140, 100 140, 64 160 Z"
                fill={hover === "espalda" ? "#60A5FA" : "#DBEAFE"}
                className="transition-all duration-150"
                transform="translate(0,10)"
              />
            </g>

            {/* Brazos */}
            <g
              onMouseEnter={() => setHover("brazo-izq")}
              onMouseLeave={() => setHover(null)}
            >
              <rect
                x="20"
                y="100"
                width="28"
                height="110"
                rx="12"
                onClick={() => handleClickZone("brazo-izq")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClickZone("brazo-izq")}
                fill={hover === "brazo-izq" ? "#60A5FA" : "#E0F2FE"}
                className="cursor-pointer transition-all duration-150"
                aria-label="Brazo izquierdo"
              />
            </g>

            <g
              onMouseEnter={() => setHover("brazo-der")}
              onMouseLeave={() => setHover(null)}
            >
              <rect
                x="152"
                y="100"
                width="28"
                height="110"
                rx="12"
                onClick={() => handleClickZone("brazo-der")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClickZone("brazo-der")}
                fill={hover === "brazo-der" ? "#60A5FA" : "#E0F2FE"}
                className="cursor-pointer transition-all duration-150"
                aria-label="Brazo derecho"
              />
            </g>

            {/* Piernas */}
            <g
              onMouseEnter={() => setHover("pierna-izq")}
              onMouseLeave={() => setHover(null)}
            >
              <rect
                x="74"
                y="186"
                width="22"
                height="130"
                rx="10"
                onClick={() => handleClickZone("pierna-izq")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClickZone("pierna-izq")}
                fill={hover === "pierna-izq" ? "#60A5FA" : "#EFF6FF"}
                className="cursor-pointer transition-all duration-150"
                aria-label="Pierna izquierda"
              />
            </g>

            <g
              onMouseEnter={() => setHover("pierna-der")}
              onMouseLeave={() => setHover(null)}
            >
              <rect
                x="104"
                y="186"
                width="22"
                height="130"
                rx="10"
                onClick={() => handleClickZone("pierna-der")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClickZone("pierna-der")}
                fill={hover === "pierna-der" ? "#60A5FA" : "#EFF6FF"}
                className="cursor-pointer transition-all duration-150"
                aria-label="Pierna derecha"
              />
            </g>

            {/* Opcional: labels/hints cuando hay hover */}
            {hover && (
              <text x="100" y="380" textAnchor="middle" className="text-sm font-medium fill-gray-700">
                {zonas.find((z) => z.id === hover)?.label}
              </text>
            )}
          </svg>

          <div className="mt-4 w-full text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="text-sm text-gray-600">Zonas:</span>
              {zonas.map((z) => (
                <button
                  key={z.id}
                  onClick={() => handleClickZone(z.id)}
                  className="text-xs px-2 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  {z.label}
                </button>
              ))}
            </div>

            <div className="mt-3">
              {loadingZone ? (
                <div className="text-sm text-gray-700">Creando sala para: {loadingZone}...</div>
              ) : (
                <div className="text-sm text-gray-500">Toca o presiona Enter sobre una zona para iniciar el chat</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}