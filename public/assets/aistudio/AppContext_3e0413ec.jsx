import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [role, setRole] = useState('tecnico');
  return (
    <AppContext.Provider value={{ role, setRole }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}

export const ROLES = {
  tecnico: 'Técnico',
  familia: 'Familia',
  joven: 'Joven / Deportista',
  arbitro: 'Árbitro',
  docente: 'Docente',
  aficionado: 'Aficionado/Espectador',
};
