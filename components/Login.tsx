import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export const Login: React.FC = () => {
  const { login } = useContext(AuthContext);
  
  const handleLogin = () => {
    // Use the login function from the context
    login();
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <div className="max-w-md w-full bg-slate-800/50 p-8 rounded-xl border border-slate-700 shadow-2xl shadow-slate-950/50">
        <h1 className="text-3xl font-bold text-gray-100 tracking-wider">
          SmartTrader <span className="text-emerald-400 font-light">| Flipa Switcher</span>
        </h1>
        <p className="mt-4 text-slate-400">
          Please connect your Deriv account to start trading. You will be redirected to the official Deriv website to log in securely.
        </p>
        <button
          onClick={handleLogin}
          className="mt-8 w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform active:scale-95 shadow-lg shadow-red-600/20"
        >
          Login with Deriv
        </button>
      </div>
    </div>
  );
};