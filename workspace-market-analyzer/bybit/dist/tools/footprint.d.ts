import type { FootprintResult } from '../types.js';
export interface GetFootprintResult {
    success: true;
    data: FootprintResult;
}
export interface GetFootprintError {
    success: false;
    error: string;
}
export type FootprintResponse = GetFootprintResult | GetFootprintError;
export declare function getFootprint(symbol: string, timeframe: string, startDate: string, endDate?: string): Promise<FootprintResponse>;
