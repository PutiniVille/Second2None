
import React from 'react';
import type { TradeResult } from '../types';
import { TradeOutcome } from '../types';

interface TradeHistoryProps {
  trades: TradeResult[];
}

export const TradeHistory: React.FC<TradeHistoryProps> = ({ trades }) => {
  return (
    <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 h-96 flex flex-col">
      <h3 className="text-lg font-semibold text-gray-300 mb-3 flex-shrink-0">Trade History</h3>
      <div className="overflow-y-auto flex-grow">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-400 uppercase bg-slate-800 sticky top-0">
            <tr>
              <th scope="col" className="px-4 py-2">Time</th>
              <th scope="col" className="px-4 py-2">Type</th>
              <th scope="col" className="px-4 py-2">Stake</th>
              <th scope="col" className="px-4 py-2">P/L</th>
              <th scope="col" className="px-4 py-2">Outcome</th>
            </tr>
          </thead>
          <tbody>
            {trades.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-500">No trades executed yet.</td>
              </tr>
            ) : (
              trades.map(trade => {
                const isWin = trade.outcome === TradeOutcome.WIN;
                return (
                  <tr key={trade.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                    <td className="px-4 py-2 text-gray-400">{new Date(trade.timestamp).toLocaleTimeString()}</td>
                    <td className="px-4 py-2 font-medium">{trade.config.tradeType.replace('_', ' ')}</td>
                    <td className="px-4 py-2 text-gray-300">{trade.config.stake.toFixed(2)}$</td>
                    <td className={`px-4 py-2 font-bold ${isWin ? 'text-green-400' : 'text-red-400'}`}>
                      {trade.profitOrLoss.toFixed(2)}$
                    </td>
                    <td className="px-4 py-2">
                       <span className={`px-2 py-1 text-xs font-semibold rounded-full ${isWin ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                         {trade.outcome}
                       </span>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
