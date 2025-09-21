// Mock Flexprice SDK for billing integration
// In a real implementation, this would be replaced with the actual Flexprice SDK

export interface BillingEvent {
  eventType: 'scenario_simulation' | 'report_generation';
  cost: number;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface BillingSession {
  sessionId: string;
  events: BillingEvent[];
  totalCost: number;
  startTime: Date;
}

class FlexpriceSDK {
  private static instance: FlexpriceSDK;
  private session: BillingSession;
  private apiKey: string;

  private constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.session = this.createSession();
  }

  static initialize(apiKey: string): FlexpriceSDK {
    if (!FlexpriceSDK.instance) {
      FlexpriceSDK.instance = new FlexpriceSDK(apiKey);
    }
    return FlexpriceSDK.instance;
  }

  static getInstance(): FlexpriceSDK {
    if (!FlexpriceSDK.instance) {
      throw new Error('Flexprice SDK not initialized. Call initialize() first.');
    }
    return FlexpriceSDK.instance;
  }

  private createSession(): BillingSession {
    return {
      sessionId: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      events: [],
      totalCost: 0,
      startTime: new Date(),
    };
  }

  async trackEvent(eventType: 'scenario_simulation' | 'report_generation', metadata?: Record<string, any>): Promise<void> {
    const costs = {
      scenario_simulation: 0.10,
      report_generation: 2.00,
    };

    const event: BillingEvent = {
      eventType,
      cost: costs[eventType],
      timestamp: new Date(),
      metadata,
    };

    this.session.events.push(event);
    this.session.totalCost += event.cost;

    // Simulate API call to Flexprice
    await this.simulateApiCall(event);
    
    console.log(`[Flexprice] Tracked ${eventType} - Cost: $${event.cost.toFixed(2)}`);
  }

  private async simulateApiCall(event: BillingEvent): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // In a real implementation, this would make an HTTP request to Flexprice API
    console.log('[Flexprice API] Event tracked:', {
      sessionId: this.session.sessionId,
      event: event.eventType,
      cost: event.cost,
      timestamp: event.timestamp.toISOString(),
    });
  }

  getSession(): BillingSession {
    return { ...this.session };
  }

  getUsageStats(): { scenariosSimulated: number; reportsGenerated: number; totalCost: number } {
    const scenariosSimulated = this.session.events.filter(e => e.eventType === 'scenario_simulation').length;
    const reportsGenerated = this.session.events.filter(e => e.eventType === 'report_generation').length;
    
    return {
      scenariosSimulated,
      reportsGenerated,
      totalCost: this.session.totalCost,
    };
  }

  async endSession(): Promise<void> {
    console.log('[Flexprice] Session ended:', {
      sessionId: this.session.sessionId,
      duration: Date.now() - this.session.startTime.getTime(),
      totalEvents: this.session.events.length,
      totalCost: this.session.totalCost,
    });

    // Simulate final billing API call
    await this.simulateApiCall({
      eventType: 'scenario_simulation', // placeholder
      cost: this.session.totalCost,
      timestamp: new Date(),
      metadata: { type: 'session_end', events: this.session.events.length }
    });
  }

  // Get detailed breakdown for reports
  getDetailedBilling(): {
    scenarios: { count: number; cost: number };
    reports: { count: number; cost: number };
    total: number;
  } {
    const scenarios = this.session.events.filter(e => e.eventType === 'scenario_simulation');
    const reports = this.session.events.filter(e => e.eventType === 'report_generation');

    return {
      scenarios: {
        count: scenarios.length,
        cost: scenarios.reduce((sum, event) => sum + event.cost, 0),
      },
      reports: {
        count: reports.length,
        cost: reports.reduce((sum, event) => sum + event.cost, 0),
      },
      total: this.session.totalCost,
    };
  }
}

// Initialize with mock API key
export const flexprice = FlexpriceSDK.initialize(process.env.NEXT_PUBLIC_FLEXPRICE_API_KEY || 'mock_api_key');

export default FlexpriceSDK;