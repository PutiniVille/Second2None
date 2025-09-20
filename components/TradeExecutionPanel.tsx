import React from 'react';
import { Button } from './ui/Button';
import { PAYOUT_RATE } from '../constants';

interface TradeExecutionPanelProps {
  stake: number;
}

const UpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
);

const DownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
);


export const TradeExecutionPanel: React.FC<TradeExecutionPanelProps> = ({ stake }) => {
    const payout = (stake * PAYOUT_RATE).toFixed(2);
    const netProfit = (parseFloat(payout) - stake).toFixed(2);
    const returnPercentage = ((parseFloat(netProfit) / stake) * 100).toFixed(0);

    return (
        <div className="space-y-4">
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 shadow-xl">
                 <div className="grid grid-cols-3 items-center gap-4">
                    <div className="flex flex-col items-center">
                        <UpIcon />
                        <span className="font-bold text-lg mt-1">Only Ups</span>
                    </div>
                    <div className="text-center">
                        <div className="text-sm text-gray-400">Stake</div>
                        <div className="text-xl font-bold">{stake.toFixed(2)} USD</div>
                    </div>
                     <div className="text-center">
                        <div className="text-sm text-gray-400">Payout</div>
                        <div className="text-xl font-bold">{payout} USD</div>
                    </div>
                </div>
                <Button variant="success" disabled className="mt-4 !py-4 text-xl">
                    Purchase
                </Button>
                <div className="text-center text-xs text-gray-500 mt-2">
                    Net profit: {netProfit} USD | Return {returnPercentage}%
                </div>
            </div>

            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 shadow-xl">
                 <div className="grid grid-cols-3 items-center gap-4">
                    <div className="flex flex-col items-center">
                        <DownIcon />
                        <span className="font-bold text-lg mt-1">Only Downs</span>
                    </div>
                    <div className="text-center">
                        <div className="text-sm text-gray-400">Stake</div>
                        <div className="text-xl font-bold">{stake.toFixed(2)} USD</div>
                    </div>
                     <div className="text-center">
                        <div className="text-sm text-gray-400">Payout</div>
                        <div className="text-xl font-bold">{payout} USD</div>
                    </div>
                </div>
                <Button variant="danger" disabled className="mt-4 !py-4 text-xl">
                    Purchase
                </Button>
                 <div className="text-center text-xs text-gray-500 mt-2">
                    Net profit: {netProfit} USD | Return {returnPercentage}%
                </div>
            </div>
        </div>
    );
};
