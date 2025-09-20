import React, { useState, useCallback, useEffect, useRef, useContext } from 'react';
import { Header } from './Header';
import { LiveTickDisplay } from './LiveTickDisplay';
import { ResultsDisplay } from './ResultsDisplay';
import { TradeHistory } from './TradeHistory';
import { TradeInterface } from './TradeInterface';
import type { TradeConfig, DualTradeOutcome, TradeResult } from '../types';
import { Market, TradeType } from '../types';
import { MARTINGALE_FACTOR } from '../constants';
import { AuthContext } from '../contexts/AuthContext';

export const Dashboard: React.FC = () => {
  const { currentTick, executeTrade, connectionStatus } = useContext(AuthContext);

  // Core Trading State
  const [isTrading, setIsTrading] = useState<boolean>(false);
  const [tradeHistory, setTradeHistory] = useState<TradeResult[]>([]);
  const [lastOutcome, setLastOutcome] = useState<DualTradeOutcome | null>(null);
  const [sessionProfit, setSessionProfit] = useState<number>(0);
  
  // Base Trade Config
  const [initialStake, setInitialStake] = useState<number>(1.00);
  const [stake, setStake] = useState<number>(1.00);
  const [duration, setDuration] = useState<number>(2);

  // Auto Trading State
  const [isAutoTrading, setIsAutoTrading] = useState<boolean>(false);
  const [takeProfit, setTakeProfit] = useState<number>(10.00);
  const [stopLoss, setStopLoss] = useState<number>(-5.00);
  const [useMartingale, setUseMartingale] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(58);
  const timerRef = useRef<number | null>(null);

  const runTradeAndCheckConditions = useCallback(async () => {
    if (isTrading || connectionStatus !== 'open') return;

    setIsTrading(true);
    setLastOutcome(null);

    const config1: TradeConfig = { id: 1, market: Market.VOL_10, stake, tradeType: TradeType.ONLY_UPS, durationTicks: duration };
    const config2: TradeConfig = { id: 2, market: Market.VOL_10, stake, tradeType: TradeType.ONLY_DOWNS, durationTicks: duration };

    try {
      // Deriv API does not support simultaneous contract buys on the same tick for the same asset.
      // We execute them sequentially. The new robust handler can manage this.
      const result1 = await executeTrade(config1);
      const result2 = await executeTrade(config2);
      
      const outcome = { result1, result2, netProfit: result1.profitOrLoss + result2.profitOrLoss };
      const newTotalProfit = sessionProfit + outcome.netProfit;

      setLastOutcome(outcome);
      setTradeHistory(prev => [outcome.result1, outcome.result2, ...prev]);
      setSessionProfit(newTotalProfit);

      if (useMartingale) {
        if (outcome.netProfit < 0) {
          setStake(s => parseFloat((s * MARTINGALE_FACTOR).toFixed(2)));
        } else {
          setStake(initialStake);
        }
      }

      if (isAutoTrading) {
        if ((takeProfit > 0 && newTotalProfit >= takeProfit) || (stopLoss < 0 && newTotalProfit <= stopLoss)) {
          setIsAutoTrading(false);
        }
      }
    } catch (error) {
      console.error("Trade execution failed:", error);
    } finally {
      setIsTrading(false);
    }
  }, [isTrading, stake, duration, sessionProfit, useMartingale, initialStake, isAutoTrading, takeProfit, stopLoss, executeTrade, connectionStatus]);

  useEffect(() => {
    if (!isAutoTrading) {
      if (timerRef.current) clearInterval(timerRef.current);
      setCountdown(58);
      return;
    }
    timerRef.current = setInterval(() => setCountdown(c => c > 0 ? c - 1 : 0), 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isAutoTrading]);

  useEffect(() => {
    if (isAutoTrading && countdown <= 0) {
      setCountdown(58);
      runTradeAndCheckConditions();
    }
  }, [countdown, isAutoTrading, runTradeAndCheckConditions]);
  
  const handleReset = useCallback(() => {
    setIsAutoTrading(false);
    setTradeHistory([]);
    setLastOutcome(null);
    setSessionProfit(0);
    setStake(initialStake);
  }, [initialStake]);

  const handleInitialStakeChange = (newInitialStake: number) => {
    setInitialStake(newInitialStake);
    if (!useMartingale || sessionProfit >= 0) {
       setStake(newInitialStake);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      <Header />
      <main className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-6">
        <div className="lg:col-span-3">
            <TradeInterface 
              isTrading={isTrading}
              isAutoTrading={isAutoTrading}
              initialStake={initialStake}
              setInitialStake={handleInitialStakeChange}
              currentStake={stake}
              duration={duration}
              setDuration={setDuration}
              onRunTrade={runTradeAndCheckConditions}
              onToggleAutoTrade={() => setIsAutoTrading(prev => !prev)}
              takeProfit={takeProfit}
              setTakeProfit={setTakeProfit}
              stopLoss={stopLoss}
              setStopLoss={setStopLoss}
              useMartingale={useMartingale}
              setUseMartingale={setUseMartingale}
              countdown={countdown}
            />
        </div>
        <div className="lg:col-span-2 flex flex-col gap-6">
          <LiveTickDisplay tick={currentTick} />
          <ResultsDisplay outcome={lastOutcome} sessionProfit={sessionProfit} onReset={handleReset} />
          <TradeHistory trades={tradeHistory} />
        </div>
      </main>
    </div>
  );
};