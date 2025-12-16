// Simulated Data Service with Adaptive Logic

export interface MarketTrend {
  id: string;
  keyword: string;
  volume: number;
  growth: number; // Percentage
  sentiment: 'positive' | 'neutral' | 'negative';
  source: 'social' | 'search' | 'news';
}

export interface CompetitorPrice {
  sku: string;
  productName: string;
  competitor: string;
  price: number;
  currency: string;
  lastUpdated: string;
  trend: 'up' | 'down' | 'stable';
}

// Adaptive Logic: Polling frequency map
const pollingFrequencies = new Map<string, number>();

export const DataService = {
  // Simulate fetching market trends
  async fetchMarketTrends(): Promise<MarketTrend[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return [
      { id: '1', keyword: 'Plant-based Protein', volume: 85000, growth: 12.5, sentiment: 'positive', source: 'social' },
      { id: '2', keyword: 'Sustainable Packaging', volume: 62000, growth: 8.2, sentiment: 'positive', source: 'news' },
      { id: '3', keyword: 'Spicy Honey', volume: 45000, growth: 24.1, sentiment: 'positive', source: 'search' },
      { id: '4', keyword: 'Gluten-free Snacks', volume: 92000, growth: -2.4, sentiment: 'neutral', source: 'search' },
      { id: '5', keyword: 'Lab-grown Meat', volume: 31000, growth: 15.8, sentiment: 'neutral', source: 'news' },
    ];
  },

  // Simulate fetching competitor pricing
  async fetchCompetitorPricing(): Promise<CompetitorPrice[]> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return [
      { sku: 'SKU-001', productName: 'Organic Oats 1kg', competitor: 'WholeFoods', price: 8.99, currency: 'USD', lastUpdated: new Date().toISOString(), trend: 'stable' },
      { sku: 'SKU-001', productName: 'Organic Oats 1kg', competitor: 'TraderJoes', price: 7.49, currency: 'USD', lastUpdated: new Date().toISOString(), trend: 'down' },
      { sku: 'SKU-002', productName: 'Almond Milk 1L', competitor: 'Walmart', price: 3.29, currency: 'USD', lastUpdated: new Date().toISOString(), trend: 'up' },
      { sku: 'SKU-003', productName: 'Protein Bar Box', competitor: 'Amazon', price: 24.99, currency: 'USD', lastUpdated: new Date().toISOString(), trend: 'stable' },
    ];
  },

  // Adaptive Logic: Adjust polling frequency based on volatility
  adjustPollingFrequency(sourceId: string, volatilityScore: number) {
    const baseFrequency = 60000; // 1 minute
    // Higher volatility = Lower interval (more frequent)
    const newFrequency = Math.max(5000, baseFrequency / (volatilityScore + 1));
    pollingFrequencies.set(sourceId, newFrequency);
    return newFrequency;
  },

  getPollingFrequency(sourceId: string) {
    return pollingFrequencies.get(sourceId) || 60000;
  }
};