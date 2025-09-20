import React from 'react';
import type { Trade } from '../types';
import { Card } from './ui/Card';

interface TradeHistoryPanelProps {
  trades: Trade[];
  onReset: () => void;
}

const TradeRow: React.FC<{ trade: Trade }> = ({ trade }) => {
    const isWin = trade.result === 'Win';
    const profitColor = isWin ? 'text-emerald-400' : 'text-red-400';
    const directionColor = trade.direction === 'Up' ? 'text-emerald-400' : 'text-red-400';
    const directionSymbol = trade.direction === 'Up' ? '▲' : '▼';

    return (
        <div className="grid grid-cols-4 items-center p-2 rounded-md hover:bg-gray-700/50 text-sm">
            <div className="text-gray-400">{trade.timestamp.toLocaleTimeString()}</div>
            <div className={`font-bold ${directionColor}`}>{directionSymbol} {trade.direction}</div>
            <div className={`font-semibold ${profitColor}`}>{isWin ? 'Win' : 'Loss'}</div>
            <div className={`font-mono text-right ${profitColor}`}>
                {isWin ? '+' : ''}{trade.profit.toFixed(2)}$
            </div>
        </div>
    );
};

export const TradeHistoryPanel: React.FC<TradeHistoryPanelProps> = ({ trades, onReset }) => {
  return (
    <Card className="max-h-[400px] lg:max-h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-sky-400">Trade Log</h2>
        <button
            onClick={onReset}
            disabled={trades.length === 0}
            className="text-xs bg-gray-700/50 hover:bg-gray-700 text-gray-300 font-semibold py-1 px-3 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            Reset
        </button>
      </div>

      <div className="flex-grow overflow-y-auto pr-2">
        {trades.length === 0 ? (
          <div className="text-center text-gray-500 pt-10">
            <p>No trades yet.</p>
            <p className="text-sm">Start the bot to see the trade log.</p>
          </div>
        ) : (
          <div className="space-y-1">
            {trades.map(trade => <TradeRow key={trade.id} trade={trade} />)}
          </div>
        )}
      </div>
    </Card>
  );
};


// Renaming the export to match the new purpose of the file
export { TradeHistoryPanel as AnalysisPanel };