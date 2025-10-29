import { createContext, useState, useContext } from "react";

const SalaContext = createContext();

export const SalaProvider = ({ children }) => {
  const [sala, setSala] = useState(null); // { sessionId, dolor, nombre, mensajes }
  return (
    <SalaContext.Provider value={{ sala, setSala }}>
      {children}
    </SalaContext.Provider>
  );
};

export const useSala = () => useContext(SalaContext);