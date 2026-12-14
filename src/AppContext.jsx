import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);
const ROLE_STORAGE_KEY = 'juegolimpio_role';

export const ROLES = {
  tecnico: 'Técnico',
  familia: 'Familia',
  joven: 'Joven / Deportista',
  arbitro: 'Árbitro',
  docente: 'Docente',
  aficionado: 'Aficionado/Espectador',
};

function getInitialRole() {
  try {
    const saved = window.localStorage.getItem(ROLE_STORAGE_KEY);
    if (saved && Object.prototype.hasOwnProperty.call(ROLES, saved)) {
      return saved;
    }
  } catch {
    // ignore storage failures in restricted contexts
  }
  return 'tecnico';
}

export function AppProvider({ children }) {
  const [role, setRoleState] = useState(getInitialRole);

  const setRole = (nextRole) => {
    const valid = Object.prototype.hasOwnProperty.call(ROLES, nextRole) ? nextRole : 'tecnico';
    setRoleState(valid);
    try {
      window.localStorage.setItem(ROLE_STORAGE_KEY, valid);
    } catch {
      // ignore storage failures
    }
  };

  return (
    <AppContext.Provider value={{ role, setRole }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
