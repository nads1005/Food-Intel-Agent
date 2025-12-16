// Analytics Engine for Benchmarking

export const AnalyticsEngine = {
  // Calculate Price Per Unit (e.g., Price per Ounce)
  calculatePricePerUnit(price: number, unitSize: number, unitType: string = 'oz'): number {
    if (unitSize <= 0) return 0;
    return Number((price / unitSize).toFixed(2));
  },

  // Estimate Sales Velocity based on Rank (Simulated logic)
  // Lower rank = Higher velocity
  estimateVelocity(salesRank: number, categoryFactor: number = 1.0): string {
    const score = (100000 - salesRank) * categoryFactor;
    if (score > 80000) return 'High';
    if (score > 40000) return 'Medium';
    return 'Low';
  },

  // Generate a benchmark comparison
  generateBenchmark(myPrice: number, competitorPrices: number[]): { position: string, diff: number } {
    const avgCompetitor = competitorPrices.reduce((a, b) => a + b, 0) / competitorPrices.length;
    const diff = ((myPrice - avgCompetitor) / avgCompetitor) * 100;
    
    let position = 'Average';
    if (diff < -5) position = 'Competitive';
    if (diff > 5) position = 'Premium';
    
    return { position, diff: Number(diff.toFixed(1)) };
  }
};