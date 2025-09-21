export interface FinancialScenario {
  employees: number;
  monthlyBudget: number;
  productPrice: number;
  marketingSpend: number;
  currentRunway: number;
  initialCash: number;
}

export interface FinancialForecasts {
  projectedRunway: number;
  monthlyBurnRate: number;
  projectedRevenue: number;
  profitMargin: number;
  breakEvenPoint: number;
}

export interface UsageStats {
  scenariosSimulated: number;
  reportsGenerated: number;
}

export class FinancialCalculator {
  static readonly AVERAGE_EMPLOYEE_COST = 8000; // Monthly cost per employee
  static readonly FIXED_OPERATIONAL_COSTS = 10000; // Monthly fixed costs
  static readonly AVERAGE_UNITS_SOLD = 500; // Monthly units sold

  static calculateForecasts(scenario: FinancialScenario): FinancialForecasts {
    // Calculate monthly costs
    const employeeCosts = scenario.employees * this.AVERAGE_EMPLOYEE_COST;
    const totalMonthlyCosts = employeeCosts + scenario.marketingSpend + this.FIXED_OPERATIONAL_COSTS;
    
    // Calculate monthly revenue
    const monthlyRevenue = scenario.productPrice * this.AVERAGE_UNITS_SOLD;
    
    // Calculate monthly profit/loss
    const monthlyProfit = monthlyRevenue - totalMonthlyCosts;
    const monthlyBurnRate = Math.max(0, totalMonthlyCosts - monthlyRevenue);
    
    // Calculate runway
    const projectedRunway = monthlyBurnRate > 0 
      ? Math.max(1, Math.round(scenario.initialCash / monthlyBurnRate))
      : 24; // Max runway if profitable
    
    // Calculate profit margin
    const profitMargin = monthlyRevenue > 0 
      ? Math.round(((monthlyRevenue - totalMonthlyCosts) / monthlyRevenue) * 100)
      : -100;
    
    // Calculate break-even point
    const breakEvenPoint = monthlyBurnRate > 0 
      ? Math.round(scenario.initialCash / monthlyBurnRate)
      : 0;

    return {
      projectedRunway,
      monthlyBurnRate,
      projectedRevenue: monthlyRevenue,
      profitMargin,
      breakEvenPoint,
    };
  }

  static calculateScenarioImpact(
    baseScenario: FinancialScenario,
    newScenario: FinancialScenario
  ): {
    runwayChange: number;
    burnRateChange: number;
    revenueChange: number;
    profitMarginChange: number;
  } {
    const baseForecast = this.calculateForecasts(baseScenario);
    const newForecast = this.calculateForecasts(newScenario);

    return {
      runwayChange: newForecast.projectedRunway - baseForecast.projectedRunway,
      burnRateChange: newForecast.monthlyBurnRate - baseForecast.monthlyBurnRate,
      revenueChange: newForecast.projectedRevenue - baseForecast.projectedRevenue,
      profitMarginChange: newForecast.profitMargin - baseForecast.profitMargin,
    };
  }

  static generateRecommendations(scenario: FinancialScenario, forecasts: FinancialForecasts): string[] {
    const recommendations: string[] = [];

    // Runway recommendations
    if (forecasts.projectedRunway < 6) {
      recommendations.push("⚠️ Critical: Runway below 6 months. Consider reducing costs or raising funds immediately.");
    } else if (forecasts.projectedRunway < 12) {
      recommendations.push("⚠️ Warning: Runway below 12 months. Start fundraising or cost optimization.");
    }

    // Burn rate recommendations
    if (forecasts.monthlyBurnRate > scenario.initialCash * 0.1) {
      recommendations.push("💰 High burn rate detected. Consider reducing marketing spend or delaying hires.");
    }

    // Revenue recommendations
    if (forecasts.profitMargin < 0) {
      recommendations.push("📈 Negative margins. Consider increasing product price or reducing operational costs.");
    } else if (forecasts.profitMargin < 20) {
      recommendations.push("📊 Low profit margins. Optimize costs or explore premium pricing strategies.");
    }

    // Team recommendations
    if (scenario.employees > 10 && forecasts.projectedRunway < 12) {
      recommendations.push("👥 Large team with short runway. Consider hiring freeze or team optimization.");
    }

    // Marketing recommendations
    if (scenario.marketingSpend > forecasts.projectedRevenue * 0.3) {
      recommendations.push("📱 Marketing spend is high relative to revenue. Optimize marketing ROI.");
    }

    return recommendations;
  }
}