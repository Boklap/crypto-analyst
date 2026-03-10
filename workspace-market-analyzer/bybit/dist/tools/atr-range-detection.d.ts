import type { RangeAnalysis, OHLCVArray } from "../types.js";
interface DataFrame {
    timestamp: number[];
    open: number[];
    high: number[];
    low: number[];
    close: number[];
    volume: number[];
    length: number;
}
export declare function detectRange(df: DataFrame): RangeAnalysis;
export declare function filterOhlcvByRange(ohlcv: OHLCVArray[], rangeInfo: RangeAnalysis): OHLCVArray[];
export {};
