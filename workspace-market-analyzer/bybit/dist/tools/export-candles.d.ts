interface ExportResult {
    success: boolean;
    error?: string;
    filepath?: string;
    candles_count?: number;
}
export declare function exportCandles5m(symbol: string): Promise<ExportResult>;
export declare function exportCandles1m(symbol: string): Promise<ExportResult>;
export {};
