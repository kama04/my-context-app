import { createContext, useState } from 'react';

// Створюємо контекст з початковими значеннями
export const AppContext = createContext({
  users: [],
  theme: 'light',
  setUsers: () => {},
  setTheme: () => {}
});

// Провайдер контексту
export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Kamila', age: 22 },
    { id: 2, name: 'Oleksandr', age: 25 }
  ]);
  const [theme, setTheme] = useState('light');

  return (
    <AppContext.Provider value={{ users, setUsers, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
};

