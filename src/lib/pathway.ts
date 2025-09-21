// Mock Pathway integration for live financial data streaming
// In a real implementation, this would connect to actual Pathway data streams

export interface LiveFinancialData {
  timestamp: Date;
  expenses: {
    monthly_operational: number;
    marketing_spend: number;
    employee_costs: number;
  };
  revenue: {
    monthly_recurring: number;
    product_sales: number;
    average_price: number;
  };
  market: {
    competitor_pricing: number[];
    market_growth_rate: number;
    customer_acquisition_cost: number;
  };
}

export type DataUpdateCallback = (data: LiveFinancialData) => void;

class PathwayClient {
  private static instance: PathwayClient;
  private subscribers: DataUpdateCallback[] = [];
  private updateInterval: NodeJS.Timeout | null = null;
  private isConnected: boolean = false;
  private currentData: LiveFinancialData;

  private constructor() {
    this.currentData = this.generateMockData();
  }

  static getInstance(): PathwayClient {
    if (!PathwayClient.instance) {
      PathwayClient.instance = new PathwayClient();
    }
    return PathwayClient.instance;
  }

  private generateMockData(): LiveFinancialData {
    const baseOperationalCost = 45000 + (Math.random() - 0.5) * 10000;
    const baseMarketingSpend = 12000 + (Math.random() - 0.5) * 5000;
    const baseEmployeeCosts = 40000 + (Math.random() - 0.5) * 8000;
    
    const baseRevenue = 95000 + (Math.random() - 0.5) * 20000;
    const baseProductSales = 480 + Math.floor((Math.random() - 0.5) * 100);
    const basePrice = Math.round((95 + (Math.random() - 0.5) * 20) * 100) / 100;

    return {
      timestamp: new Date(),
      expenses: {
        monthly_operational: Math.round(baseOperationalCost),
        marketing_spend: Math.round(baseMarketingSpend),
        employee_costs: Math.round(baseEmployeeCosts),
      },
      revenue: {
        monthly_recurring: Math.round(baseRevenue),
        product_sales: baseProductSales,
        average_price: basePrice,
      },
      market: {
        competitor_pricing: [
          Math.round((90 + Math.random() * 20) * 100) / 100,
          Math.round((85 + Math.random() * 30) * 100) / 100,
          Math.round((110 + Math.random() * 40) * 100) / 100,
        ],
        market_growth_rate: Math.round((0.15 + (Math.random() - 0.5) * 0.1) * 1000) / 1000,
        customer_acquisition_cost: Math.round(45 + (Math.random() - 0.5) * 20),
      },
    };
  }

  connect(): Promise<void> {
    return new Promise((resolve) => {
      console.log('[Pathway] Connecting to live data stream...');
      
      // Simulate connection delay
      setTimeout(() => {
        this.isConnected = true;
        this.startDataUpdates();
        console.log('[Pathway] Connected to live financial data stream');
        resolve();
      }, 1000);
    });
  }

  disconnect(): void {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
    this.isConnected = false;
    this.subscribers = [];
    console.log('[Pathway] Disconnected from data stream');
  }

  private startDataUpdates(): void {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }

    // Update data every 10 seconds (for demo purposes)
    this.updateInterval = setInterval(() => {
      this.currentData = this.generateMockData();
      this.notifySubscribers();
    }, 10000);
  }

  private notifySubscribers(): void {
    this.subscribers.forEach(callback => {
      try {
        callback(this.currentData);
      } catch (error) {
        console.error('[Pathway] Error notifying subscriber:', error);
      }
    });
  }

  subscribe(callback: DataUpdateCallback): () => void {
    this.subscribers.push(callback);
    
    // Immediately send current data to new subscriber
    callback(this.currentData);
    
    // Return unsubscribe function
    return () => {
      const index = this.subscribers.indexOf(callback);
      if (index > -1) {
        this.subscribers.splice(index, 1);
      }
    };
  }

  getCurrentData(): LiveFinancialData {
    return { ...this.currentData };
  }

  isConnectedToStream(): boolean {
    return this.isConnected;
  }

  // Method to get insights based on live data
  getDataInsights(): {
    trend: 'positive' | 'negative' | 'stable';
    recommendations: string[];
    keyChanges: string[];
  } {
    const data = this.currentData;
    const recommendations: string[] = [];
    const keyChanges: string[] = [];
    
    // Analyze competitor pricing
    const avgCompetitorPrice = data.market.competitor_pricing.reduce((a, b) => a + b, 0) / data.market.competitor_pricing.length;
    if (data.revenue.average_price > avgCompetitorPrice * 1.2) {
      recommendations.push('Consider price optimization - you\'re pricing significantly above competitors');
    } else if (data.revenue.average_price < avgCompetitorPrice * 0.8) {
      recommendations.push('Opportunity to increase pricing - competitors are charging more');
    }

    // Analyze market growth
    if (data.market.market_growth_rate > 0.2) {
      recommendations.push('Strong market growth detected - consider increasing marketing spend');
      keyChanges.push(`Market growing at ${(data.market.market_growth_rate * 100).toFixed(1)}%`);
    }

    // Analyze CAC vs Revenue
    const customerLifetimeValue = data.revenue.average_price * 12; // Assuming annual retention
    if (data.market.customer_acquisition_cost > customerLifetimeValue * 0.3) {
      recommendations.push('High customer acquisition cost - optimize marketing efficiency');
    }

    // Determine overall trend
    const revenueToExpenseRatio = data.revenue.monthly_recurring / (data.expenses.monthly_operational + data.expenses.marketing_spend);
    let trend: 'positive' | 'negative' | 'stable' = 'stable';
    
    if (revenueToExpenseRatio > 1.2) {
      trend = 'positive';
    } else if (revenueToExpenseRatio < 0.8) {
      trend = 'negative';
    }

    return {
      trend,
      recommendations,
      keyChanges,
    };
  }
}

// Export singleton instance
export const pathwayClient = PathwayClient.getInstance();