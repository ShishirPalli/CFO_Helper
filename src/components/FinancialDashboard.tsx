'use client'

import { FinancialScenario, FinancialForecasts, FinancialCalculator } from '@/lib/financialModels'

interface FinancialDashboardProps {
  scenario: FinancialScenario;
  forecasts: FinancialForecasts;
}

export default function FinancialDashboard({ scenario, forecasts }: FinancialDashboardProps) {
  const recommendations = FinancialCalculator.generateRecommendations(scenario, forecasts)

  const MetricCard = ({ 
    title, 
    value, 
    unit = '', 
    trend, 
    status = 'neutral' 
  }: {
    title: string;
    value: number;
    unit?: string;
    trend?: number;
    status?: 'good' | 'warning' | 'danger' | 'neutral';
  }) => {
    const statusColors = {
      good: 'bg-green-50 border-green-200 text-green-800',
      warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      danger: 'bg-red-50 border-red-200 text-red-800',
      neutral: 'bg-blue-50 border-blue-200 text-blue-800',
    }

    return (
      <div className={`p-4 rounded-lg border ${statusColors[status]}`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm opacity-75">{title}</p>
            <p className="text-2xl font-bold">
              {typeof value === 'number' ? value.toLocaleString() : value}{unit}
            </p>
          </div>
          {trend !== undefined && (
            <div className={`text-sm font-medium ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend >= 0 ? '+' : ''}{trend}
            </div>
          )}
        </div>
      </div>
    )
  }

  const getRunwayStatus = (runway: number) => {
    if (runway < 6) return 'danger'
    if (runway < 12) return 'warning'
    return 'good'
  }

  const getProfitMarginStatus = (margin: number) => {
    if (margin < 0) return 'danger'
    if (margin < 20) return 'warning'
    return 'good'
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Financial Forecast</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard
            title="Runway"
            value={forecasts.projectedRunway}
            unit=" months"
            status={getRunwayStatus(forecasts.projectedRunway)}
          />
          
          <MetricCard
            title="Monthly Burn Rate"
            value={forecasts.monthlyBurnRate}
            unit=""
            status={forecasts.monthlyBurnRate > 0 ? 'warning' : 'good'}
          />
          
          <MetricCard
            title="Monthly Revenue"
            value={forecasts.projectedRevenue}
            unit=""
            status="neutral"
          />
          
          <MetricCard
            title="Profit Margin"
            value={forecasts.profitMargin}
            unit="%"
            status={getProfitMarginStatus(forecasts.profitMargin)}
          />
          
          <MetricCard
            title="Break-even Point"
            value={forecasts.breakEvenPoint}
            unit=" months"
            status="neutral"
          />
          
          <MetricCard
            title="Team Size"
            value={scenario.employees}
            unit=" people"
            status="neutral"
          />
        </div>
      </div>

      {/* Simple Chart Visualization */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cash Flow Projection</h3>
        
        <div className="space-y-4">
          {/* Cash flow bar chart simulation */}
          <div className="space-y-2">
            {Array.from({ length: Math.min(12, forecasts.projectedRunway) }, (_, i) => {
              const month = i + 1
              const remainingCash = scenario.initialCash - (forecasts.monthlyBurnRate * month)
              const cashPercentage = Math.max(0, (remainingCash / scenario.initialCash) * 100)
              
              return (
                <div key={month} className="flex items-center space-x-3">
                  <div className="w-16 text-sm text-gray-600">Month {month}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        cashPercentage > 50 ? 'bg-green-500' :
                        cashPercentage > 25 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.max(2, cashPercentage)}%` }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-gray-700">
                      ${remainingCash > 0 ? Math.round(remainingCash).toLocaleString() : '0'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Recommendations</h3>
          
          <div className="space-y-3">
            {recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-lg">{recommendation.split(' ')[0]}</div>
                <p className="text-sm text-gray-700 flex-1">
                  {recommendation.substring(recommendation.indexOf(' ') + 1)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}