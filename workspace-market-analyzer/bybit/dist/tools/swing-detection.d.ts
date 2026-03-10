import type { SwingAnalysis } from "../types.js";
interface DataFrame {
    timestamp: number[];
    open: number[];
    high: number[];
    low: number[];
    close: number[];
    volume: number[];
    length: number;
}
export declare function analyzeSwingStructure(df: DataFrame): SwingAnalysis;
export {};
