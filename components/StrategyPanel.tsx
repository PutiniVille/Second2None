import React from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { DERIV_ASSETS } from '../constants';

interface ControlPanelProps {
  isRunning: boolean;
  countdown: number;
  initialStake: number;
  onInitialStakeChange: (value: number) => void;
  currentStake: number;
  duration: number;
  onDurationChange: (value: number) => void;
  onStart: () => void;
  onStop: () => void;
  selectedAsset: string;
  onAssetChange: (value: string) => void;
  takeProfit: number;
  onTakeProfitChange: (value: number) => void;
  stopLoss: number;
  onStopLossChange: (value: number) => void;
  sessionProfit: number;
  isMartingaleEnabled: boolean;
  onIsMartingaleEnabledChange: (value: boolean) => void;
  martingaleMultiplier: number;
  onMartingaleMultiplierChange: (value: number) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  isRunning,
  countdown,
  initialStake,
  onInitialStakeChange,
  currentStake,
  duration,
  onDurationChange,
  onStart,
  onStop,
  selectedAsset,
  onAssetChange,
  takeProfit,
  onTakeProfitChange,
  stopLoss,
  onStopLossChange,
  sessionProfit,
  isMartingaleEnabled,
  onIsMartingaleEnabledChange,
  martingaleMultiplier,
  onMartingaleMultiplierChange,
}) => {
  const sessionProfitColor = sessionProfit > 0 ? 'text-emerald-400' : sessionProfit < 0 ? 'text-red-400' : 'text-gray-300';
  const sessionProfitSign = sessionProfit > 0 ? '+' : '';

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-sky-400">Bot Controls</h2>
        <div className={`px-3 py-1 text-sm font-semibold rounded-full ${isRunning ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
          {isRunning ? 'Running' : 'Stopped'}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center bg-gray-900/50 p-4 rounded-lg">
              <p className="text-gray-400 text-sm">Next trade in</p>
              <p className="text-4xl font-mono font-bold text-white">{countdown}s</p>
        </div>
         <div className="text-center bg-gray-900/50 p-4 rounded-lg">
            <p className="text-gray-400 text-sm">Session P/L</p>
            <p className={`text-2xl font-mono font-bold ${sessionProfitColor}`}>
                {sessionProfitSign}{sessionProfit.toFixed(2)} USD
            </p>
        </div>
      </div>


      <div className="space-y-6">
        <div>
            <label htmlFor="asset" className="block text-sm font-medium text-gray-300 mb-1">Market</label>
            <Select
                id="asset"
                value={selectedAsset}
                onChange={e => onAssetChange(e.target.value)}
                disabled={isRunning}
            >
                {DERIV_ASSETS.map(asset => (
                    <option key={asset} value={asset}>{asset}</option>
                ))}
            </Select>
        </div>

        <div>
          <label htmlFor="stake" className="block text-sm font-medium text-gray-300 mb-1">Initial Stake (USD)</label>
          <Input 
            id="stake"
            type="number"
            value={initialStake}
            onChange={e => onInitialStakeChange(Math.max(0.35, Number(e.target.value)))}
            placeholder="e.g., 1.00"
            disabled={isRunning}
          />
           <p className="text-xs text-gray-500 mt-1">Minimum: 0.35</p>
        </div>

        {/* Martingale Strategy Section */}
        <div className="border border-gray-700 rounded-lg p-4 space-y-4 bg-gray-900/30">
            <div className="flex items-center justify-between">
                <label htmlFor="martingale-enabled" className="font-semibold text-gray-200">Martingale Strategy</label>
                <input
                    id="martingale-enabled"
                    type="checkbox"
                    className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-sky-500 focus:ring-sky-500"
                    checked={isMartingaleEnabled}
                    onChange={e => onIsMartingaleEnabledChange(e.target.checked)}
                    disabled={isRunning}
                />
            </div>
             <div>
                <label htmlFor="martingale-multiplier" className="block text-sm font-medium text-gray-300 mb-1">Multiplier on Loss</label>
                <Input
                    id="martingale-multiplier"
                    type="number"
                    value={martingaleMultiplier}
                    onChange={e => onMartingaleMultiplierChange(Math.max(0.1, Number(e.target.value)))}
                    placeholder="e.g., 1.5"
                    disabled={!isMartingaleEnabled || isRunning}
                    aria-label="Martingale Multiplier"
                />
            </div>
            <div className="text-sm">
                <span className="text-gray-400">Current Stake: </span>
                <span className="font-bold font-mono text-white">{currentStake.toFixed(2)} USD</span>
            </div>
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-300 mb-1">Duration (ticks)</label>
          <Input 
            id="duration"
            type="number"
            value={duration}
            onChange={e => onDurationChange(Math.max(2, Number(e.target.value)))}
            placeholder="Minimum: 2"
            disabled={isRunning}
          />
           <p className="text-xs text-gray-500 mt-1">Minimum: 2</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
                <label htmlFor="take-profit" className="block text-sm font-medium text-gray-300 mb-1">Take Profit (USD)</label>
                <Input
                    id="take-profit"
                    type="number"
                    value={takeProfit}
                    onChange={e => onTakeProfitChange(Math.max(0, Number(e.target.value)))}
                    placeholder="e.g., 50"
                    disabled={isRunning}
                    aria-label="Take Profit"
                />
                <p className="text-xs text-gray-500 mt-1">0 = disabled</p>
            </div>
            <div>
                <label htmlFor="stop-loss" className="block text-sm font-medium text-gray-300 mb-1">Stop Loss (USD)</label>
                <Input
                    id="stop-loss"
                    type="number"
                    value={stopLoss}
                    onChange={e => onStopLossChange(Math.max(0, Number(e.target.value)))}
                    placeholder="e.g., 25"
                    disabled={isRunning}
                    aria-label="Stop Loss"
                />
                <p className="text-xs text-gray-500 mt-1">0 = disabled</p>
            </div>
        </div>
        
        {isRunning ? (
          <Button onClick={onStop} variant="danger">
            Stop Bot
          </Button>
        ) : (
          <Button onClick={onStart}>
            Start Bot
          </Button>
        )}
      </div>
    </Card>
  );
};

// Renaming the export to match the new purpose of the file
export { ControlPanel as StrategyPanel };