import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export const Header: React.FC = () => {
  const { accounts, selectedAccount, balance, logout, selectAccount, connectionStatus } = useContext(AuthContext);

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'open': return 'bg-green-500';
      case 'connecting': return 'bg-yellow-500';
      default: return 'bg-red-500';
    }
  };

  return (
    <header className="flex justify-between items-center p-4 bg-slate-800/50 rounded-lg border border-slate-700 backdrop-blur-sm">
      <h1 className="text-xl md:text-2xl font-bold text-gray-100 tracking-wider">
        SmartTrader <span className="text-emerald-400 font-light">| Flipa Switcher</span>
      </h1>
      <div className="flex items-center space-x-4">
        {selectedAccount && (
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <select 
                value={selectedAccount.loginid}
                onChange={(e) => {
                  const newAccount = accounts.find(a => a.loginid === e.target.value);
                  if (newAccount) selectAccount(newAccount);
                }}
                className="bg-slate-700/50 border border-slate-600 rounded-md px-3 py-1 text-white focus:ring-emerald-500 focus:border-emerald-500 transition text-sm font-semibold"
              >
                {accounts.map(acc => (
                  <option key={acc.loginid} value={acc.loginid}>
                    {acc.loginid} ({acc.is_virtual ? 'Demo' : acc.currency})
                  </option>
                ))}
              </select>
              <p className="text-lg font-mono text-emerald-400">{balance.toFixed(2)} {selectedAccount.currency}</p>
            </div>
          </div>
        )}
        <button onClick={logout} className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-lg transition-all text-sm">
          Logout
        </button>
        <div className="flex items-center space-x-2">
          <span className={`relative flex h-3 w-3`}>
            {connectionStatus === 'open' && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
            <span className={`relative inline-flex rounded-full h-3 w-3 ${getStatusColor()}`}></span>
          </span>
          <span className="text-sm text-gray-400 capitalize">{connectionStatus}</span>
        </div>
      </div>
    </header>
  );
};
