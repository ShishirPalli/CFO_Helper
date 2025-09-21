'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import ScenarioControls from '@/components/ScenarioControls'
import FinancialDashboard from '@/components/FinancialDashboard'
import ReportGenerator from '@/components/ReportGenerator'
import UsageTracker from '@/components/UsageTracker'
import { flexprice } from '@/lib/flexprice'
import { pathwayClient, LiveFinancialData } from '@/lib/pathway'
import { APP_CONFIG } from '@/lib/config'

export default function Dashboard() {
  const { user, logout, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  const [scenario, setScenario] = useState({
    employees: 5,
    monthlyBudget: 50000,
    productPrice: 100,
    marketingSpend: 10000,
    currentRunway: 12, // months
    initialCash: 600000,
  })

  const [forecasts, setForecasts] = useState({
    projectedRunway: 12,
    monthlyBurnRate: 50000,
    projectedRevenue: 100000,
    profitMargin: 20,
    breakEvenPoint: 18, // months
  })

  const [usageStats, setUsageStats] = useState({
    scenariosSimulated: 0,
    reportsGenerated: 0,
  })

  const [liveData, setLiveData] = useState<LiveFinancialData | null>(null)
  const [pathwayConnected, setPathwayConnected] = useState(false)

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push(APP_CONFIG.urls.login)
    }
  }, [isAuthenticated, isLoading, router])

  // Initialize Pathway connection on component mount
  useEffect(() => {
    if (!isAuthenticated) return

    const initializePathway = async () => {
      try {
        await pathwayClient.connect()
        setPathwayConnected(true)
        
        // Subscribe to live data updates
        const unsubscribe = pathwayClient.subscribe((data: LiveFinancialData) => {
          setLiveData(data)
          
          // Optionally adjust scenario based on live data
          setScenario(prev => ({
            ...prev,
            productPrice: Math.round(data.revenue.average_price),
            marketingSpend: data.expenses.marketing_spend,
          }))
        })

        // Cleanup function
        return () => {
          unsubscribe()
          pathwayClient.disconnect()
        }
      } catch (error) {
        console.error('Failed to connect to Pathway:', error)
      }
    }

    initializePathway()
  }, [isAuthenticated])

  const handleScenarioChange = async (newScenario: typeof scenario) => {
    setScenario(newScenario)
    
    // Calculate new forecasts based on scenario changes
    const newForecasts = calculateForecasts(newScenario)
    setForecasts(newForecasts)
    
    // Track billing event with Flexprice
    try {
      await flexprice.trackEvent('scenario_simulation', {
        scenario: newScenario,
        forecasts: newForecasts,
      })
    } catch (error) {
      console.error('Flexprice tracking error:', error)
    }
    
    // Update usage stats from Flexprice
    const flexpriceStats = flexprice.getUsageStats()
    setUsageStats(flexpriceStats)
  }

  const handleReportGenerated = async () => {
    // Track billing event with Flexprice
    try {
      await flexprice.trackEvent('report_generation', {
        scenario,
        forecasts,
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      console.error('Flexprice tracking error:', error)
    }
    
    // Update usage stats from Flexprice
    const flexpriceStats = flexprice.getUsageStats()
    setUsageStats(flexpriceStats)
  }

  const calculateForecasts = (currentScenario: typeof scenario) => {
    // Simple financial modeling logic
    const employeeCost = currentScenario.employees * 8000 // Average cost per employee
    const totalMonthlyCost = employeeCost + currentScenario.marketingSpend + 10000 // Fixed costs
    const monthlyRevenue = (currentScenario.productPrice * 500) // Assuming 500 units sold
    const monthlyProfit = monthlyRevenue - totalMonthlyCost
    const burnRate = totalMonthlyCost - monthlyRevenue
    const projectedRunway = burnRate > 0 ? currentScenario.initialCash / burnRate : 24
    const profitMargin = ((monthlyRevenue - totalMonthlyCost) / monthlyRevenue) * 100
    
    return {
      projectedRunway: Math.max(1, Math.round(projectedRunway)),
      monthlyBurnRate: Math.max(0, burnRate),
      projectedRevenue: monthlyRevenue,
      profitMargin: Math.round(profitMargin),
      breakEvenPoint: burnRate > 0 ? Math.round(currentScenario.initialCash / Math.abs(burnRate)) : 0,
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <img 
                src={APP_CONFIG.logo.src} 
                alt={APP_CONFIG.logo.alt}
                width={60}
                height={60}
                className="rounded-lg"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{APP_CONFIG.name}</h1>
                <p className="text-sm text-gray-500">Welcome back, {user?.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                {user?.company && <span>{user.company} • </span>}
                {user?.email}
              </div>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-gray-900 text-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Scenario Controls */}
          <div className="lg:col-span-1">
            <ScenarioControls 
              scenario={scenario} 
              onScenarioChange={handleScenarioChange} 
            />
            <div className="mt-6">
              <UsageTracker usageStats={usageStats} />
            </div>
          </div>

          {/* Dashboard */}
          <div className="lg:col-span-2">
            {/* Live Data Status */}
            {pathwayConnected && liveData && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-green-800">
                      Live Data Connected
                    </span>
                  </div>
                  <div className="text-xs text-green-600">
                    Last update: {liveData.timestamp.toLocaleTimeString()}
                  </div>
                </div>
                <div className="mt-2 text-xs text-green-700">
                  Market data is automatically updating your scenarios in real-time
                </div>
              </div>
            )}
            
            <FinancialDashboard 
              scenario={scenario} 
              forecasts={forecasts} 
            />
            <div className="mt-6">
              <ReportGenerator 
                scenario={scenario} 
                forecasts={forecasts} 
                onReportGenerated={handleReportGenerated}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}