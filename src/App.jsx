import { useContext, useEffect } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import UserList from './components/UserList';

function AppContent() {
  const { theme, setTheme } = useContext(AppContext);

  // Додаємо клас до body для теми
  useEffect(() => {
    document.body.className = theme === 'dark' ? 'dark' : '';
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={toggleTheme}>
        ({theme})
      </button>
      <UserList />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

