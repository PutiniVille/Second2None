import React from 'react';
import type { DualTradeOutcome } from '../types';
import { TradeOutcome } from '../types';
import { ResetIcon } from './icons/ResetIcon';

interface ResultsDisplayProps {
  outcome: DualTradeOutcome | null;
  sessionProfit: number;
  onReset: () => void;
}

const ResultCard: React.FC<{ result: any; title: string; borderColor: string }> = ({ result, title, borderColor }) => {
  const isWin = result?.outcome === TradeOutcome.WIN;
  const color = isWin ? 'text-green-400' : 'text-red-400';
  const bgColor = isWin ? 'bg-green-500/10' : 'bg-red-500/10';
  
  return (
    <div className={`p-3 rounded-md ${bgColor} border-l-4 ${borderColor}`}>
      <div className="flex justify-between items-center">
        <span className="font-bold text-gray-300">{title}</span>
        {result && (
            <span className={`px-2 py-0.5 text-xs font-semibold rounded ${isWin ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                {result.outcome}
            </span>
        )}
      </div>
      <div className="mt-2 text-2xl font-semibold">
        {result ? (
          <span className={color}>{result.profitOrLoss.toFixed(2)}$</span>
        ) : (
          <span className="text-gray-500">-.--$</span>
        )}
      </div>
    </div>
  );
};

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ outcome, sessionProfit, onReset }) => {
  const netProfit = outcome?.netProfit ?? null;
  const isNetWin = netProfit !== null && netProfit >= 0;
  const netColor = netProfit === null ? 'text-gray-400' : isNetWin ? 'text-green-400' : 'text-red-400';
  const sessionColor = sessionProfit >= 0 ? 'text-green-400' : 'text-red-400';

  return (
    <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <div className="flex justify-between items-center mb-3">
             <h3 className="text-md font-semibold text-gray-300">Last Trade Result</h3>
             <button onClick={onReset} className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-700/50 hover:bg-slate-700 px-2 py-1 rounded-md transition-colors">
                <ResetIcon />
                Reset Session
             </button>
        </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
         <ResultCard result={outcome?.result1} title="Only Ups" borderColor="border-green-500" />
         <ResultCard result={outcome?.result2} title="Only Downs" borderColor="border-red-500" />
      </div>
      <div className="border-t border-slate-700 pt-3 flex justify-between items-center">
        <div>
          <span className="text-sm text-gray-400">Net P/L: </span>
          <span className={`font-bold text-lg ${netColor}`}>
            {netProfit !== null ? `${netProfit >= 0 ? '+' : ''}${netProfit.toFixed(2)}$` : '-.--$'}
          </span>
        </div>
        <div>
           <span className="text-sm text-gray-400">Session P/L: </span>
           <span className={`font-bold text-lg ${sessionColor}`}>
            {sessionProfit.toFixed(2)}$
           </span>
        </div>
      </div>
    </div>
  );
};
