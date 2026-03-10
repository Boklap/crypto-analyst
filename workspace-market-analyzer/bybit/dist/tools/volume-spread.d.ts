import type { VSAResult } from '../types.js';
export interface GetVolumeSpreadResult {
    success: true;
    data: VSAResult;
}
export interface GetVolumeSpreadError {
    success: false;
    error: string;
}
export type VolumeSpreadResponse = GetVolumeSpreadResult | GetVolumeSpreadError;
export declare function getVolumeSpread(symbol: string): Promise<VolumeSpreadResponse>;
