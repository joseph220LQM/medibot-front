import axios from "axios";

const API_URL = "https://medi-bot-back.vercel.app/api/sala";

export const crearSala = async (userId, dolor, nombre) => {
  const { data } = await axios.post(`${API_URL}/crearSala`, { userId, dolor, nombre });
  return data;
};

export const enviarMensaje = async (sessionId, userId, message) => {
  const { data } = await axios.post(`${API_URL}/mensaje`, { sessionId, userId, message });
  return data;
};

export const enviarFeedback = async (feedback, satisfaccion) => {
  const { data } = await axios.post(`${API_URL}/feedback`, { feedback, satisfaccion });
  return data;
};