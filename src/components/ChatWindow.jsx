import { useState } from "react";
import { useSala } from "../context/SalaContext";
import { enviarMensaje, enviarFeedback } from "../services/api";
import { useUser, useClerk } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

export default function ChatWindow() {
  const { sala, setSala } = useSala();
  const { user } = useUser();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [satisfaccion, setSatisfaccion] = useState(0);
  const [feedbackEnviado, setFeedbackEnviado] = useState(false);
  const [chatFinalizado, setChatFinalizado] = useState(false);

  // Enviar mensaje al backend
  const handleSend = async () => {
    if (!input.trim()) return;
    try {
      const res = await enviarMensaje(sala.sessionId, user.id, input);
      setSala({
        ...sala,
        mensajes: [
          ...sala.mensajes,
          { role: "user", text: input },
          { role: "bot", text: res.respuesta },
        ],
      });
      setInput("");
    } catch (err) {
      console.error("Error enviando mensaje:", err);
      alert("Error enviando mensaje. Intenta nuevamente.");
    }
  };

  // Enviar feedback
  const handleFeedback = async () => {
    if (!feedback.trim() || satisfaccion === 0) {
      alert("Por favor escribe un comentario y selecciona una calificación.");
      return;
    }
    try {
      await enviarFeedback(feedback, satisfaccion);
      setFeedbackEnviado(true);
      setTimeout(() => navigate("/"), 2000); // vuelve al inicio después de 2s
    } catch (error) {
      console.error("Error enviando feedback:", error);
      alert("No se pudo enviar tu retroalimentación.");
    }
  };

  // Finalizar chat (muestra feedback)
  const handleEndChat = () => {
    setChatFinalizado(true);
  };

  // Cerrar sesión Clerk
  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Cabecera */}
      <div className="flex justify-between items-center px-4 py-3 bg-white border-b shadow-sm">
        <h2 className="text-lg font-semibold text-gray-700">
          Bienvenido, {user?.firstName || "Usuario"} 👋
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handleEndChat}
            className="text-sm bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
          >
            Finalizar chat 🛑
          </button>
          <button
            onClick={handleLogout}
            className="text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {/* Mensajes */}
      <div className="flex-1 overflow-y-auto p-4">
        {sala.mensajes.map((msg, i) => (
          <div
            key={i}
            className={`my-2 p-2 rounded-xl max-w-[80%] ${
              msg.role === "user"
                ? "bg-blue-500 text-white self-end ml-auto"
                : "bg-gray-300"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input o Feedback */}
      {!chatFinalizado ? (
        // Campo de chat
        <div className="flex p-4 border-t bg-white">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border rounded-xl p-2"
            placeholder="Escribe tu mensaje..."
          />
          <button
            onClick={handleSend}
            className="ml-2 bg-blue-600 text-white px-4 rounded-xl hover:bg-blue-700 transition"
          >
            Enviar
          </button>
        </div>
      ) : (
        // Feedback después de finalizar
        <div className="p-4 border-t bg-gray-100 text-center">
          {!feedbackEnviado ? (
            <>
              <h3 className="text-lg font-semibold mb-2">
                ¿Qué te pareció la atención del asistente? 🤖
              </h3>

              {/* Estrellas */}
              <div className="flex justify-center mb-3">
                {[1, 2, 3, 4, 5].map((num) => (
                  <span
                    key={num}
                    onClick={() => setSatisfaccion(num)}
                    className={`cursor-pointer text-2xl ${
                      num <= satisfaccion ? "text-yellow-400" : "text-gray-400"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Comentario */}
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Escribe tus comentarios..."
                className="w-full border rounded-lg p-2 mb-3 text-sm"
                rows="2"
              />

              <div className="flex justify-center gap-4">
                <button
                  onClick={handleFeedback}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Enviar retroalimentación
                </button>
                <button
                  onClick={() => navigate("/")}
                  className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
                >
                  Volver al inicio
                </button>
              </div>
            </>
          ) : (
            <p className="text-green-600 font-medium">
              ¡Gracias por tu retroalimentación! 💙
            </p>
          )}
        </div>
      )}
    </div>
  );
}


