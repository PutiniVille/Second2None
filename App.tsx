import React, { useContext } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { AuthContext, AuthProvider } from './contexts/AuthContext';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useContext(AuthContext);

  // The logic to handle the login redirect is now self-contained within AuthProvider.
  // This simplifies the App component and makes the auth flow more robust.
  return isAuthenticated ? <Dashboard /> : <Login />;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-900 font-sans text-gray-200 selection:bg-emerald-500 selection:text-white">
        <AppContent />
      </div>
    </AuthProvider>
  );
};

export default App;