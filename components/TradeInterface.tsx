import React from 'react';
import { Market } from '../types';
import { MARKETS } from '../constants';
import { RunIcon } from './icons/RunIcon';
import { AutoRunIcon } from './icons/AutoRunIcon';
import { Switch } from './Switch';

interface TradeInterfaceProps {
  isTrading: boolean;
  isAutoTrading: boolean;
  initialStake: number;
  setInitialStake: (value: number) => void;
  currentStake: number;
  duration: number;
  setDuration: (value: number) => void;
  onRunTrade: () => void;
  onToggleAutoTrade: () => void;
  takeProfit: number;
  setTakeProfit: (value: number) => void;
  stopLoss: number;
  setStopLoss: (value: number) => void;
  useMartingale: boolean;
  setUseMartingale: (value: boolean) => void;
  countdown: number;
}

export const TradeInterface: React.FC<TradeInterfaceProps> = (props) => {
    const {
        isTrading, isAutoTrading, initialStake, setInitialStake, currentStake,
        duration, setDuration, onRunTrade, onToggleAutoTrade,
        takeProfit, setTakeProfit, stopLoss, setStopLoss,
        useMartingale, setUseMartingale, countdown
    } = props;

    const controlsDisabled = isTrading || isAutoTrading;

    return (
        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 flex flex-col gap-4 h-full justify-between">
            <div>
                <h2 className="text-lg font-semibold text-gray-300 border-b border-slate-700 pb-2 mb-4">Trade Configuration</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Column 1: Core Config */}
                    <div className="flex flex-col gap-4">
                         <div>
                            <label htmlFor="market" className="block text-sm font-medium text-gray-400 mb-1">Market</label>
                            <select id="market" disabled className="w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-white cursor-not-allowed">
                                {MARKETS.map(market => <option key={market} value={market}>{market}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="duration" className="block text-sm font-medium text-gray-400 mb-1">Duration (ticks)</label>
                            <input type="number" id="duration" value={duration} 
                                onChange={(e) => setDuration(Math.max(2, Math.min(5, parseInt(e.target.value, 10) || 2)))} 
                                disabled={controlsDisabled} min="2" max="5" 
                                className="w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-emerald-500 focus:border-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-50" 
                            />
                        </div>
                        <div>
                            <label htmlFor="stake" className="block text-sm font-medium text-gray-400 mb-1">Initial Stake (USD)</label>
                            <input type="number" id="stake" value={initialStake} 
                                onChange={(e) => setInitialStake(Math.max(0.35, parseFloat(e.target.value) || 0))} 
                                disabled={controlsDisabled} min="0.35" step="0.01" 
                                className="w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-emerald-500 focus:border-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-50" 
                            />
                             <p className="text-xs text-slate-400 mt-1">Current trade stake: {currentStake.toFixed(2)} USD</p>
                        </div>
                    </div>
                    {/* Column 2: Auto Config */}
                    <div className="flex flex-col gap-4 p-3 bg-slate-800 rounded-lg border border-slate-700">
                        <h3 className="text-md font-semibold text-gray-300">Automatic Trading</h3>
                        <div>
                            <label htmlFor="takeProfit" className="block text-sm font-medium text-gray-400 mb-1">Take Profit (USD)</label>
                            <input type="number" id="takeProfit" value={takeProfit} 
                                onChange={(e) => setTakeProfit(parseFloat(e.target.value) || 0)} 
                                disabled={controlsDisabled} min="0" step="0.01" 
                                className="w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-emerald-500 focus:border-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-50" 
                            />
                        </div>
                         <div>
                            <label htmlFor="stopLoss" className="block text-sm font-medium text-gray-400 mb-1">Stop Loss (USD)</label>
                            <input type="number" id="stopLoss" value={stopLoss} 
                                onChange={(e) => setStopLoss(Math.min(0, parseFloat(e.target.value) || 0))} 
                                disabled={controlsDisabled} max="0" step="0.01" 
                                className="w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-emerald-500 focus:border-emerald-500 transition disabled:cursor-not-allowed disabled:opacity-50" 
                            />
                        </div>
                        <div className="flex justify-between items-center mt-2">
                            <label htmlFor="martingale" className="text-sm font-medium text-gray-400">Use Martingale</label>
                            <Switch id="martingale" checked={useMartingale} onChange={setUseMartingale} disabled={controlsDisabled} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="border-t border-slate-700 pt-4 flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={onRunTrade} disabled={isTrading || isAutoTrading} className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform active:scale-95">
                        {isTrading && !isAutoTrading ? (
                            <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                        ) : (
                           <RunIcon />
                        )}
                        <span>Single Run</span>
                    </button>
                    <button onClick={onToggleAutoTrade} disabled={isTrading && !isAutoTrading} className={`w-full flex items-center justify-center gap-2 font-bold py-3 px-4 rounded-lg transition-all duration-300 transform active:scale-95 ${isAutoTrading ? 'bg-red-600 hover:bg-red-500 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'} disabled:bg-slate-600 disabled:cursor-not-allowed`}>
                        <AutoRunIcon />
                        <span>{isAutoTrading ? 'Stop Auto Run' : 'Start Auto Run'}</span>
                    </button>
                </div>
                {isAutoTrading && (
                    <div className="text-center p-2 bg-slate-700/50 rounded-md">
                        {isTrading ? (
                             <p className="text-emerald-400 animate-pulse">Executing trade...</p>
                        ) : (
                             <p className="text-gray-400">Next trade in <span className="font-mono font-bold text-lg text-white">{countdown}</span>s</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
