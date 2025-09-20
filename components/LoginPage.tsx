import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';

interface LoginPageProps {
  onLogin: (email: string, accountType: 'Demo' | 'Real') => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState<'Demo' | 'Real'>('Demo');
  const [error, setError] = useState('');

  const handleLoginClick = () => {
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    // Basic email format validation for better UX
    if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Please enter a valid email address.');
        return;
    }
    setError('');
    onLogin(email, accountType);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <Card className="max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-sky-400 mb-6">Log In to Deriv</h2>
        {error && (
          <div className="bg-red-500/20 text-red-400 p-3 rounded-md mb-4 text-center text-sm">
            {error}
          </div>
        )}
        <div className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              required
              aria-required="true"
              aria-invalid={!!error}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">Password</label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              aria-required="true"
              aria-invalid={!!error}
            />
          </div>
          <div>
            <label htmlFor="accountType" className="block text-sm font-medium text-gray-300 mb-1">Account Type</label>
            <Select
              id="accountType"
              value={accountType}
              onChange={(e) => setAccountType(e.target.value as 'Demo' | 'Real')}
            >
              <option value="Demo">Demo Account</option>
              <option value="Real">Real Account</option>
            </Select>
          </div>
          <Button onClick={handleLoginClick}>
            Log In
          </Button>
        </div>
      </Card>
    </div>
  );
};
