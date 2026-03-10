import ccxt from 'ccxt';
import dotenv from 'dotenv';
dotenv.config();
let exchange = null;
export function getExchange() {
    if (!exchange) {
        exchange = new ccxt.bybit({
            apiKey: process.env.BYBIT_API_KEY,
            secret: process.env.BYBIT_API_SECRET,
            enableRateLimit: true,
        });
    }
    return exchange;
}
