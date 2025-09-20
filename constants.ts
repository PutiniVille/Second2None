import { Market } from './types';

// Deriv Application ID
// Using the user-provided ID to ensure correct authorization.
export const DERIV_APP_ID = '101754';

export const WEBSOCKET_URL = `wss://ws.derivws.com/websockets/v3?app_id=${DERIV_APP_ID}`;


export const MARKETS: Market[] = [
  Market.VOL_10,
];

// Payout rate is now determined by the API, this is a fallback.
export const PAYOUT_RATE = 2.82;

// Martingale factor
export const MARTINGALE_FACTOR = 2.1;