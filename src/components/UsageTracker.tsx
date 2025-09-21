'use client'

import { UsageStats } from '@/lib/financialModels'

interface UsageTrackerProps {
  usageStats: UsageStats;
}

export default function UsageTracker({ usageStats }: UsageTrackerProps) {
  // Mock billing rates (in practice, these would come from Flexprice)
  const SCENARIO_RATE = 0.10 // $0.10 per scenario
  const REPORT_RATE = 2.00   // $2.00 per report

  const totalScenarioCost = usageStats.scenariosSimulated * SCENARIO_RATE
  const totalReportCost = usageStats.reportsGenerated * REPORT_RATE
  const totalCost = totalScenarioCost + totalReportCost

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Usage & Billing</h2>
      
      <div className="space-y-4">
        {/* Usage Statistics */}
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
            <div>
              <p className="text-sm text-blue-600">Scenarios Simulated</p>
              <p className="text-xl font-bold text-blue-800">{usageStats.scenariosSimulated}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-600">Cost</p>
              <p className="text-lg font-semibold text-blue-800">
                ${totalScenarioCost.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <div>
              <p className="text-sm text-green-600">Reports Generated</p>
              <p className="text-xl font-bold text-green-800">{usageStats.reportsGenerated}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-600">Cost</p>
              <p className="text-lg font-semibold text-green-800">
                ${totalReportCost.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Total Cost */}
        <div className="border-t pt-4">
          <div className="flex justify-between items-center p-4 bg-gray-100 rounded-lg">
            <div>
              <p className="text-sm text-gray-600">Total Session Cost</p>
              <p className="text-2xl font-bold text-gray-900">${totalCost.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Powered by Flexprice</p>
            </div>
          </div>
        </div>

        {/* Pricing Info */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-900 mb-2">💰 Pricing</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p>• Scenario simulation: $0.10 each</p>
            <p>• Report generation: $2.00 each</p>
            <p>• Pay only for what you use</p>
          </div>
        </div>

        {/* Usage Tips */}
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="font-medium text-yellow-900 mb-2">💡 Usage Tips</h3>
          <div className="text-sm text-yellow-700 space-y-1">
            <p>• Test multiple scenarios to find optimal settings</p>
            <p>• Generate reports for important decisions</p>
            <p>• Use quick scenarios to save time</p>
          </div>
        </div>

        {/* Live Data Status */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
            <div>
              <p className="text-sm text-purple-600">Live Data Stream</p>
              <p className="text-xs text-purple-500">via Pathway</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-purple-700">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}