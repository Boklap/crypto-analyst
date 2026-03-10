import type { MarketProfileResult } from "../types.js";
export interface GetMarketProfileParams {
    symbol: string;
    timeframe: string;
    startDate: string;
    endDate: string;
    minVolumePct?: number;
    tickSize?: number;
}
export interface GetMarketProfileResult {
    success: true;
    data: MarketProfileResult;
}
export interface GetMarketProfileError {
    success: false;
    error: string;
}
export type MarketProfileResponse = GetMarketProfileResult | GetMarketProfileError;
export declare function getMarketProfile(params: GetMarketProfileParams): Promise<MarketProfileResponse>;
