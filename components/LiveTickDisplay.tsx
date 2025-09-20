import React from 'react';
import { TrendUpIcon } from './icons/TrendUpIcon';

interface LiveTickDisplayProps {
  tick: number | null;
}

export const LiveTickDisplay: React.FC<LiveTickDisplayProps> = ({ tick }) => {
  const parts = tick?.toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",").split('.') || ['9,378', '41'];
  const mainPart = parts[0];
  const decimalPart = parts[1];

  return (
    <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 flex flex-col justify-center items-center h-full">
      <div className="flex items-center gap-2 text-gray-400 text-sm">
        <TrendUpIcon />
        <span>Volatility 10 (1s) Index</span>
      </div>
      <div className="text-4xl md:text-5xl font-mono mt-2 text-white tracking-wider">
        {tick === null ? (
          <span>-</span>
        ) : (
          <>
            <span>{mainPart}.</span>
            <span className="text-emerald-400 font-bold">{decimalPart}</span>
          </>
        )}
      </div>
       <div className="text-xs text-slate-500 mt-2">Live Market Data</div>
    </div>
  );
};