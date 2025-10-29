import { useSala } from "../context/SalaContext";
import { crearSala } from "../services/api";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

export default function BodySelector() {
  const zonas = ["cabeza", "pecho", "brazo", "pierna", "espalda"];
  const { setSala } = useSala();
  const { user } = useUser();
  const navigate = useNavigate();

  const handleClick = async (zona) => {
    const res = await crearSala(user.id, zona, user.firstName || "Usuario");
    setSala({
      sessionId: res.sessionId,
      dolor: zona,
      nombre: user.firstName,
      mensajes: [{ role: "bot", text: res.respuesta }],
    });
    navigate("/chat");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">¿Dónde te duele?</h1>
      <div className="grid grid-cols-3 gap-4">
        {zonas.map((zona) => (
          <button
            key={zona}
            onClick={() => handleClick(zona)}
            className="bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-600"
          >
            {zona}
          </button>
        ))}
      </div>
    </div>
  );
}