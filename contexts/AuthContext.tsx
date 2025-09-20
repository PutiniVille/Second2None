import React, { createContext, useState, useCallback, useEffect, useRef } from 'react';
import type { DerivAccount, AuthorizeResponse, BalanceResponse, TickResponse, ProposalResponse, BuyResponse, TransactionResponse, TradeResult, TradeConfig } from '../types';
import { TradeOutcome } from '../types';
import { DERIV_APP_ID, WEBSOCKET_URL } from '../constants';

type ConnectionStatus = 'closed' | 'connecting' | 'open';

// For managing pending trade promises
type PendingContract = {
  config: TradeConfig;
  resolve: (result: TradeResult) => void;
  reject: (reason?: any) => void;
};

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  accounts: DerivAccount[];
  selectedAccount: DerivAccount | null;
  balance: number;
  connectionStatus: ConnectionStatus;
  currentTick: number | null;
  login: () => void;
  logout: () => void;
  selectAccount: (account: DerivAccount) => void;
  executeTrade: (config: TradeConfig) => Promise<TradeResult>;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [accounts, setAccounts] = useState<DerivAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<DerivAccount | null>(null);
  const [balance, setBalance] = useState<number>(0);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('closed');
  const [currentTick, setCurrentTick] = useState<number | null>(null);
  
  const ws = useRef<WebSocket | null>(null);
  const requestCounter = useRef(0);
  const pendingProposals = useRef(new Map<number, (proposal: ProposalResponse['proposal']) => void>()).current;
  const pendingBuys = useRef(new Map<number, (buy: BuyResponse['buy']) => void>()).current;
  const pendingContracts = useRef(new Map<number, PendingContract>()).current;

  const connect = useCallback((authToken: string) => {
    if (ws.current && ws.current.readyState < 2) return;
    
    setConnectionStatus('connecting');
    ws.current = new WebSocket(WEBSOCKET_URL);

    ws.current.onopen = () => {
      setConnectionStatus('open');
      ws.current?.send(JSON.stringify({ authorize: authToken }));
    };

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.error) {
        console.error('WebSocket Error:', data.error);
        if (data.error.code === 'InvalidToken') logout();
        return;
      }

      const msg_type = data.msg_type;
      const req_id = data.echo_req?.req_id;

      switch (msg_type) {
        case 'authorize':
          const authResponse = data as AuthorizeResponse;
          const accs = authResponse.authorize.account_list;
          setAccounts(accs);
          localStorage.setItem('deriv_accounts', JSON.stringify(accs));
          
          const currentLoginId = authResponse.authorize.loginid;
          const currentAcc = accs.find(a => a.loginid === currentLoginId)!;
          
          const savedSelectedAccount = localStorage.getItem('deriv_selected_account');
          const selected = savedSelectedAccount ? JSON.parse(savedSelectedAccount) : null;

          if (!selected || !accs.find(a => a.loginid === selected.loginid)) {
            setSelectedAccount(currentAcc);
            localStorage.setItem('deriv_selected_account', JSON.stringify(currentAcc));
          } else {
            setSelectedAccount(selected);
          }

          setBalance(authResponse.authorize.balance);
          ws.current?.send(JSON.stringify({ balance: 1, subscribe: 1 }));
          ws.current?.send(JSON.stringify({ ticks: 'R_10' }));
          break;
        case 'balance':
           setBalance((data as BalanceResponse).balance.balance);
           break;
        case 'tick':
            setCurrentTick((data as TickResponse).tick.quote);
            break;
        case 'proposal':
            if (req_id && pendingProposals.has(req_id)) {
                pendingProposals.get(req_id)?.((data as ProposalResponse).proposal);
                pendingProposals.delete(req_id);
            }
            break;
        case 'buy':
            if (req_id && pendingBuys.has(req_id)) {
                pendingBuys.get(req_id)?.((data as BuyResponse).buy);
                pendingBuys.delete(req_id);
            }
            break;
        case 'transaction':
            const transaction = (data as TransactionResponse).transaction;
            if (transaction.action === 'sell' && pendingContracts.has(transaction.contract_id)) {
                const { config, resolve } = pendingContracts.get(transaction.contract_id)!;
                const outcome = transaction.amount > config.stake ? TradeOutcome.WIN : TradeOutcome.LOSS;
                const profitOrLoss = transaction.amount - config.stake;
                
                const result: TradeResult = {
                    id: `${transaction.transaction_id}`,
                    config,
                    outcome,
                    profitOrLoss,
                    entryTick: 0, // Not available directly
                    exitTick: 0, // Not available directly
                    tickSeries: [],
                    timestamp: transaction.purchase_time * 1000,
                    contractId: transaction.contract_id
                };
                resolve(result);
                pendingContracts.delete(transaction.contract_id);
            }
            break;
      }
    };

    ws.current.onclose = () => setConnectionStatus('closed');
  }, []);

  // Effect to handle initialization and OAuth redirect
  useEffect(() => {
    const processLoginRedirect = () => {
        const hash = window.location.hash.substring(1);
        if (!hash) return null;

        const params = new URLSearchParams(hash);
        const tokenParam = params.get('token');
        const accountsParam = params.get('account_list');

        if (tokenParam) {
            localStorage.setItem('deriv_token', tokenParam);
            if (accountsParam) {
                localStorage.setItem('deriv_accounts', accountsParam);
            }
            // Clean the URL hash after processing
            window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
            return tokenParam;
        }
        return null;
    };
    
    const redirectedToken = processLoginRedirect();
    const storedToken = localStorage.getItem('deriv_token');
    const activeToken = redirectedToken || storedToken;

    if (activeToken) {
        setToken(activeToken);
        setIsAuthenticated(true);
        // The effect below will now trigger the WebSocket connection
    }
  }, []);

  // Effect to manage WebSocket connection based on token
  useEffect(() => {
    if (token) {
      connect(token);
    }
    return () => {
      ws.current?.close();
    };
  }, [token, connect]);

  const login = () => {
     // Using window.location.origin is more robust for OAuth redirects.
     const redirectUri = window.location.origin;
     const oauthUrl = `https://oauth.deriv.com/oauth2/authorize?app_id=${DERIV_APP_ID}&l=EN&scopes=read,trade,payments,admin&redirect_uri=${redirectUri}`;
     window.location.href = oauthUrl;
  };

  const logout = useCallback(() => {
    localStorage.clear();
    setToken(null);
    setIsAuthenticated(false);
    setAccounts([]);
    setSelectedAccount(null);
    setBalance(0);
    ws.current?.close();
  }, []);
  
  const selectAccount = (account: DerivAccount) => {
      if(account.loginid !== selectedAccount?.loginid && token) {
        localStorage.setItem('deriv_selected_account', JSON.stringify(account));
        setSelectedAccount(account);
        // Re-authorize with new primary account to switch context
        ws.current?.send(JSON.stringify({ authorize: token }));
      }
  };

  const executeTrade = (config: TradeConfig): Promise<TradeResult> => {
    return new Promise((resolve, reject) => {
        if (!ws.current || ws.current.readyState !== WebSocket.OPEN || !selectedAccount) {
            return reject(new Error("WebSocket not connected or no account selected."));
        }
        
        const req_id = ++requestCounter.current;
        const proposalReq = {
            proposal: 1,
            amount: config.stake,
            basis: "stake",
            contract_type: config.tradeType,
            currency: selectedAccount.currency,
            duration: config.durationTicks,
            duration_unit: "t",
            symbol: config.market,
            req_id
        };

        pendingProposals.set(req_id, (proposal) => {
            const buyReq = { buy: proposal.id, price: config.stake, req_id };
            pendingBuys.set(req_id, (buy) => {
                pendingContracts.set(buy.contract_id, { config, resolve, reject });
            });
            ws.current?.send(JSON.stringify(buyReq));
        });
        
        ws.current.send(JSON.stringify(proposalReq));
    });
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, token, accounts, selectedAccount, balance, login, logout, selectAccount, connectionStatus, currentTick, executeTrade }}>
      {children}
    </AuthContext.Provider>
  );
};