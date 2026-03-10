export function analyzeSwingStructure(df) {
    const n = df.length;
    const emptyResult = {
        swing_price: null,
        swing_ts: null,
        swing_type: null,
        swing_start_ts: 0,
        swing_end_ts: 0,
        swing_range_pct: 0,
    };
    if (n === 0) {
        return emptyResult;
    }
    const lastIndex = n - 1;
    const lastTs = df.timestamp[lastIndex];
    if (n === 1) {
        return {
            swing_price: df.close[0],
            swing_ts: df.timestamp[0],
            swing_type: null,
            swing_start_ts: df.timestamp[0],
            swing_end_ts: df.timestamp[0],
            swing_range_pct: 0,
        };
    }
    const lookbackPeriod = 15;
    const breakouts = [];
    for (let i = lastIndex; i >= 0; i--) {
        const lookbackStart = Math.min(i + 1, lastIndex);
        const lookbackEnd = Math.min(i + lookbackPeriod, lastIndex);
        if (lookbackEnd - lookbackStart + 1 < 2) {
            continue;
        }
        let sumHigh = 0;
        let sumLow = 0;
        let count = 0;
        for (let j = lookbackStart; j <= lookbackEnd; j++) {
            sumHigh += df.high[j];
            sumLow += df.low[j];
            count++;
        }
        const topAvg = sumHigh / count;
        const bottomAvg = sumLow / count;
        const currentHigh = df.high[i];
        const currentLow = df.low[i];
        const upperThreshold = topAvg * 1.3;
        const lowerThreshold = bottomAvg * 0.7;
        if (currentHigh > upperThreshold) {
            const pctAboveAverage = ((currentHigh - topAvg) / topAvg) * 100;
            breakouts.push({
                candleIndex: i,
                price: currentHigh,
                type: "high",
                pctAboveAverage,
            });
        }
        const effectiveLowerThreshold = bottomAvg * 0.7;
        if (currentLow < bottomAvg * 0.7) {
            const pctBelowAverage = ((bottomAvg - currentLow) / bottomAvg) * 100;
            breakouts.push({
                candleIndex: i,
                price: currentLow,
                type: "low",
                pctAboveAverage: pctBelowAverage,
            });
        }
    }
    if (breakouts.length === 0) {
        const swingPrice = df.close[0];
        const swingTs = df.timestamp[0];
        const lastPrice = df.close[lastIndex];
        const swingRangePct = lastPrice > 0 ? (Math.abs(lastPrice - swingPrice) / swingPrice) * 100 : 0;
        return {
            swing_price: Math.round(swingPrice * 1e6) / 1e6,
            swing_ts: swingTs,
            swing_type: null,
            swing_start_ts: swingTs,
            swing_end_ts: lastTs,
            swing_range_pct: Math.round(swingRangePct * 100) / 100,
        };
    }
    const seventyPctBreakouts = breakouts.filter((b) => b.pctAboveAverage >= 70);
    let selectedBreakout;
    if (seventyPctBreakouts.length > 0) {
        seventyPctBreakouts.sort((a, b) => b.pctAboveAverage - a.pctAboveAverage);
        selectedBreakout = seventyPctBreakouts[0];
    }
    else {
        breakouts.sort((a, b) => a.candleIndex - b.candleIndex);
        selectedBreakout = breakouts[0];
    }
    const swingPrice = selectedBreakout.price;
    const swingTs = df.timestamp[selectedBreakout.candleIndex];
    const lastPrice = df.close[lastIndex];
    const swingRangePct = lastPrice > 0 ? (Math.abs(lastPrice - swingPrice) / swingPrice) * 100 : 0;
    return {
        swing_price: Math.round(swingPrice * 1e6) / 1e6,
        swing_ts: swingTs,
        swing_type: selectedBreakout.type,
        swing_start_ts: swingTs,
        swing_end_ts: lastTs,
        swing_range_pct: Math.round(swingRangePct * 100) / 100,
    };
}
