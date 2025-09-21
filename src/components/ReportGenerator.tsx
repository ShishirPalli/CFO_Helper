'use client'

import { useState, useRef } from 'react'
import jsPDF from 'jspdf'
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, LineElement, PointElement } from 'chart.js'
import { FinancialScenario, FinancialForecasts, FinancialCalculator } from '@/lib/financialModels'
import { APP_CONFIG } from '@/lib/config'

// Register Chart.js components
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
)

interface ReportGeneratorProps {
  scenario: FinancialScenario;
  forecasts: FinancialForecasts;
  onReportGenerated: () => void;
}

export default function ReportGenerator({ scenario, forecasts, onReportGenerated }: ReportGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  // Helper function to convert image to base64
  const imageToBase64 = (src: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        canvas.width = img.width
        canvas.height = img.height
        ctx?.drawImage(img, 0, 0)
        resolve(canvas.toDataURL('image/png'))
      }
      img.onerror = reject
      img.src = src
    })
  }

  // Helper function to create pie chart for cost breakdown
  const createPieChart = (): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas')
      canvas.width = 300
      canvas.height = 300
      const ctx = canvas.getContext('2d')

      if (ctx) {
        // Clear canvas with white background
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, 300, 300)
        
        const totalCosts = scenario.employees * 5000 + scenario.marketingSpend + 10000 // Overhead
        const data = [
          { label: 'Personnel', value: scenario.employees * 5000, color: '#3B82F6' },
          { label: 'Marketing', value: scenario.marketingSpend, color: '#10B981' },
          { label: 'Overhead', value: 10000, color: '#F59E0B' },
        ]

        let currentAngle = -Math.PI / 2 // Start from top
        const centerX = 150
        const centerY = 150
        const radius = 100

        // Draw pie slices
        data.forEach((slice) => {
          const sliceAngle = (slice.value / totalCosts) * 2 * Math.PI
          
          ctx.beginPath()
          ctx.moveTo(centerX, centerY)
          ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle)
          ctx.closePath()
          ctx.fillStyle = slice.color
          ctx.fill()
          
          // Add stroke for better visibility
          ctx.strokeStyle = '#FFFFFF'
          ctx.lineWidth = 3
          ctx.stroke()
          
          // Add percentage labels
          if (sliceAngle > 0.2) { // Only show labels for slices larger than ~11%
            const labelAngle = currentAngle + sliceAngle / 2
            const labelX = centerX + Math.cos(labelAngle) * (radius * 0.65)
            const labelY = centerY + Math.sin(labelAngle) * (radius * 0.65)
            const percentage = ((slice.value / totalCosts) * 100).toFixed(1)
            
            ctx.fillStyle = '#FFFFFF'
            ctx.font = 'bold 14px Arial'
            ctx.textAlign = 'center'
            ctx.strokeStyle = '#000000'
            ctx.lineWidth = 1
            ctx.strokeText(`${percentage}%`, labelX, labelY)
            ctx.fillText(`${percentage}%`, labelX, labelY)
          }
          
          currentAngle += sliceAngle
        })

        // Add border around entire pie
        ctx.strokeStyle = '#CCCCCC'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
        ctx.stroke()
      }

      resolve(canvas.toDataURL('image/png'))
    })
  }

  // Helper function to create bar chart for revenue projection
  const createBarChart = (): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas')
      canvas.width = 500
      canvas.height = 300
      const ctx = canvas.getContext('2d')

      if (ctx) {
        // Clear canvas with white background
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, 500, 300)
        
        const months = ['Month 1', 'Month 3', 'Month 6', 'Month 9', 'Month 12']
        const revenues = [
          forecasts.projectedRevenue * 0.5,
          forecasts.projectedRevenue * 0.7,
          forecasts.projectedRevenue,
          forecasts.projectedRevenue * 1.2,
          forecasts.projectedRevenue * 1.5,
        ]
        const costs = [
          forecasts.monthlyBurnRate,
          forecasts.monthlyBurnRate * 0.95,
          forecasts.monthlyBurnRate * 0.9,
          forecasts.monthlyBurnRate * 0.85,
          forecasts.monthlyBurnRate * 0.8,
        ]

        const maxValue = Math.max(...revenues, ...costs) * 1.1
        const chartHeight = 180
        const chartWidth = 350
        const barWidth = 25
        const spacing = 60
        const chartStartX = 60
        const chartStartY = 40

        // Draw axes
        ctx.strokeStyle = '#333333'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(chartStartX, chartStartY)
        ctx.lineTo(chartStartX, chartStartY + chartHeight)
        ctx.lineTo(chartStartX + chartWidth, chartStartY + chartHeight)
        ctx.stroke()

        // Draw bars
        months.forEach((month, index) => {
          const x = chartStartX + 20 + index * spacing
          
          // Revenue bar (blue)
          const revenueHeight = (revenues[index] / maxValue) * chartHeight
          ctx.fillStyle = '#3B82F6'
          ctx.fillRect(x, chartStartY + chartHeight - revenueHeight, barWidth, revenueHeight)
          
          // Cost bar (red)
          const costHeight = (costs[index] / maxValue) * chartHeight
          ctx.fillStyle = '#EF4444'
          ctx.fillRect(x + barWidth + 3, chartStartY + chartHeight - costHeight, barWidth, costHeight)
          
          // Month labels
          ctx.fillStyle = '#000000'
          ctx.font = '10px Arial'
          ctx.textAlign = 'center'
          ctx.fillText(month, x + barWidth, chartStartY + chartHeight + 15)
        })

        // Y-axis labels
        ctx.fillStyle = '#666666'
        ctx.font = '9px Arial'
        ctx.textAlign = 'right'
        for (let i = 0; i <= 4; i++) {
          const value = (maxValue / 4) * i
          const y = chartStartY + chartHeight - (i * chartHeight / 4)
          ctx.fillText(`$${(value / 1000).toFixed(0)}k`, chartStartX - 5, y + 3)
        }

        // Legend
        ctx.fillStyle = '#3B82F6'
        ctx.fillRect(80, 260, 15, 10)
        ctx.fillStyle = '#000000'
        ctx.font = '12px Arial'
        ctx.textAlign = 'left'
        ctx.fillText('Revenue', 100, 268)

        ctx.fillStyle = '#EF4444'
        ctx.fillRect(180, 260, 15, 10)
        ctx.fillText('Costs', 200, 268)
      }

      resolve(canvas.toDataURL('image/png'))
    })
  }

  const generatePDFReport = async () => {
    setIsGenerating(true)
    
    try {
      // Generate charts first
      const pieChartData = await createPieChart()
      const barChartData = await createBarChart()
      
      // Create new PDF document
      const pdf = new jsPDF()
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      
      // Colors
      const primaryColor: [number, number, number] = [59, 130, 246] // Blue
      const secondaryColor: [number, number, number] = [107, 114, 128] // Gray
      const accentColor: [number, number, number] = [34, 197, 94] // Green
      
      // Header with logo and title
      pdf.setFillColor(...primaryColor)
      pdf.rect(0, 0, pageWidth, 50, 'F')
      
      // Add logo if available
      try {
        const logoBase64 = await imageToBase64('/logo.png')
        pdf.addImage(logoBase64, 'PNG', 15, 10, 30, 30)
      } catch (error) {
        // Fallback to robot emoji if logo not found
        pdf.setFontSize(20)
        pdf.setTextColor(255, 255, 255)
        pdf.text('🤖', 20, 30)
      }
      
      // App name and title
      pdf.setTextColor(255, 255, 255)
      pdf.setFontSize(24)
      pdf.setFont('helvetica', 'bold')
      pdf.text(APP_CONFIG.name, 55, 25)
      
      pdf.setFontSize(12)
      pdf.setFont('helvetica', 'normal')
      pdf.text('Financial Scenario Report', 55, 35)
      
      // Report date
      pdf.setFontSize(10)
      const reportDate = new Date().toLocaleDateString()
      pdf.text(`Generated: ${reportDate}`, pageWidth - 20, 30, { align: 'right' })
      
      // Main content
      let yPos = 70
      
      // Executive Summary Section
      pdf.setTextColor(0, 0, 0)
      pdf.setFontSize(20)
      pdf.setFont('helvetica', 'bold')
      pdf.text('Executive Summary', 20, yPos)
      yPos += 15
      
      // Summary box
      pdf.setFillColor(248, 250, 252) // Light gray background
      pdf.rect(20, yPos, pageWidth - 40, 40, 'F')
      pdf.setDrawColor(59, 130, 246)
      pdf.rect(20, yPos, pageWidth - 40, 40)
      
      pdf.setFontSize(11)
      pdf.setFont('helvetica', 'normal')
      const summaryText = `This financial analysis projects a ${forecasts.projectedRunway}-month runway with a monthly burn rate of $${forecasts.monthlyBurnRate.toLocaleString()}. The business shows ${forecasts.profitMargin >= 0 ? 'positive' : 'negative'} profit margins at ${forecasts.profitMargin}% and is expected to reach break-even in ${forecasts.breakEvenPoint} months.`
      const summaryLines = pdf.splitTextToSize(summaryText, pageWidth - 60)
      pdf.text(summaryLines, 30, yPos + 15)
      
      yPos += 60
      
      // Scenario Overview Section
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'bold')
      pdf.setTextColor(...primaryColor)
      pdf.text('Scenario Parameters', 20, yPos)
      yPos += 15
      
      // Create a nice table for scenario data
      const scenarioData = [
        ['Team Size', `${scenario.employees} employees`],
        ['Product Price', `$${scenario.productPrice.toLocaleString()}`],
        ['Marketing Budget', `$${scenario.marketingSpend.toLocaleString()}/month`],
        ['Initial Capital', `$${scenario.initialCash.toLocaleString()}`],
      ]
      
      pdf.setFontSize(11)
      pdf.setFont('helvetica', 'normal')
      pdf.setTextColor(0, 0, 0)
      
      scenarioData.forEach(([label, value], index) => {
        const rowY = yPos + (index * 15)
        
        // Alternating row colors
        if (index % 2 === 0) {
          pdf.setFillColor(248, 250, 252)
          pdf.rect(20, rowY - 5, pageWidth - 40, 12, 'F')
        }
        
        pdf.setFont('helvetica', 'bold')
        pdf.text(label + ':', 25, rowY)
        pdf.setFont('helvetica', 'normal')
        pdf.text(value, 80, rowY)
      })
      
      yPos += 80
      
      // Add Cost Breakdown Pie Chart
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'bold')
      pdf.setTextColor(...primaryColor)
      pdf.text('Cost Breakdown Analysis', 20, yPos)
      yPos += 25
      
      // Add pie chart on the left
      pdf.addImage(pieChartData, 'PNG', 20, yPos, 70, 70)
      
      // Add legend on the right with proper spacing
      const legendX = 100
      const legendY = yPos
      
      pdf.setFontSize(12)
      pdf.setFont('helvetica', 'bold')
      pdf.setTextColor(...primaryColor)
      pdf.text('Cost Categories:', legendX, legendY)
      
      const totalCosts = scenario.employees * 5000 + scenario.marketingSpend + 10000
      const costData = [
        { label: 'Personnel', color: '#3B82F6', amount: scenario.employees * 5000 },
        { label: 'Marketing', color: '#10B981', amount: scenario.marketingSpend },
        { label: 'Overhead', color: '#F59E0B', amount: 10000 },
      ]
      
      pdf.setFontSize(9)
      pdf.setFont('helvetica', 'normal')
      pdf.setTextColor(0, 0, 0)
      
      costData.forEach((item, index) => {
        const itemY = legendY + 12 + (index * 16)
        
        // Color square
        const r = parseInt(item.color.slice(1, 3), 16)
        const g = parseInt(item.color.slice(3, 5), 16)
        const b = parseInt(item.color.slice(5, 7), 16)
        pdf.setFillColor(r, g, b)
        pdf.rect(legendX, itemY - 3, 6, 6, 'F')
        
        // Label and data
        pdf.setTextColor(0, 0, 0)
        pdf.setFont('helvetica', 'bold')
        pdf.text(item.label, legendX + 10, itemY)
        
        pdf.setFont('helvetica', 'normal')
        const percentage = ((item.amount / totalCosts) * 100).toFixed(1)
        pdf.text(`$${item.amount.toLocaleString()} (${percentage}%)`, legendX + 10, itemY + 7)
      })
      
      yPos += 80
      
      // Check if we need a new page
      if (yPos > pageHeight - 120) {
        pdf.addPage()
        yPos = 30
      }
      
      // Revenue Projection Chart
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'bold')
      pdf.setTextColor(...primaryColor)
      pdf.text('Revenue vs. Cost Projection', 20, yPos)
      yPos += 20
      
      // Add bar chart
      pdf.addImage(barChartData, 'PNG', 20, yPos, 125, 75)
      
      yPos += 85
      yPos += 80
      
      // Financial Metrics Section
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'bold')
      pdf.setTextColor(...primaryColor)
      pdf.text('Key Financial Metrics', 20, yPos)
      yPos += 15
      
      // Create metrics cards
      const metrics = [
        { label: 'Projected Runway', value: `${forecasts.projectedRunway} months`, color: forecasts.projectedRunway >= 12 ? accentColor : [239, 68, 68] as [number, number, number] },
        { label: 'Monthly Burn Rate', value: `$${forecasts.monthlyBurnRate.toLocaleString()}`, color: secondaryColor },
        { label: 'Monthly Revenue', value: `$${forecasts.projectedRevenue.toLocaleString()}`, color: accentColor },
        { label: 'Profit Margin', value: `${forecasts.profitMargin}%`, color: forecasts.profitMargin >= 0 ? accentColor : [239, 68, 68] as [number, number, number] },
      ]
      
      metrics.forEach((metric, index) => {
        const cardX = 20 + (index % 2) * 85
        const cardY = yPos + Math.floor(index / 2) * 35
        
        // Metric card background
        pdf.setFillColor(...metric.color)
        pdf.rect(cardX, cardY, 80, 25, 'F')
        
        // Metric text
        pdf.setTextColor(255, 255, 255)
        pdf.setFontSize(10)
        pdf.setFont('helvetica', 'bold')
        pdf.text(metric.label, cardX + 5, cardY + 8)
        
        pdf.setFontSize(12)
        pdf.text(metric.value, cardX + 5, cardY + 18)
      })
      
      yPos += 80
      
      // Check if we need a new page for recommendations
      if (yPos > pageHeight - 100) {
        pdf.addPage()
        yPos = 30
      }
      
      // Key Insights Section
      const recommendations = FinancialCalculator.generateRecommendations(scenario, forecasts)
      if (recommendations.length > 0) {
        pdf.setFontSize(16)
        pdf.setFont('helvetica', 'bold')
        pdf.setTextColor(...primaryColor)
        pdf.text('AI-Powered Insights & Recommendations', 20, yPos)
        yPos += 15
        
        pdf.setFontSize(10)
        pdf.setFont('helvetica', 'normal')
        pdf.setTextColor(0, 0, 0)
        
        recommendations.slice(0, 5).forEach((rec, index) => {
          // Check if we need a new page
          if (yPos > pageHeight - 40) {
            pdf.addPage()
            yPos = 30
          }
          
          // Recommendation box
          pdf.setFillColor(248, 250, 252)
          pdf.rect(20, yPos - 5, pageWidth - 40, 20, 'F')
          pdf.setDrawColor(59, 130, 246)
          pdf.rect(20, yPos - 5, pageWidth - 40, 20)
          
          // Recommendation icon and text
          const cleanRec = rec.replace(/[⚠️💰📈📊👥📱]/g, '').trim()
          pdf.setFontSize(10)
          pdf.text(`💡`, 25, yPos + 5)
          
          const lines = pdf.splitTextToSize(cleanRec, pageWidth - 60)
          pdf.text(lines, 35, yPos + 5)
          
          yPos += 25
        })
        
        yPos += 10
      }
      
      // Financial Health Assessment
      if (yPos > pageHeight - 80) {
        pdf.addPage()
        yPos = 30
      }
      
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'bold')
      pdf.setTextColor(...primaryColor)
      pdf.text('Financial Health Assessment', 20, yPos)
      yPos += 15
      
      // Health status based on multiple factors
      let healthStatus = 'Excellent'
      let healthColor: [number, number, number] = [34, 197, 94] // Green
      let healthScore = 100
      
      if (forecasts.projectedRunway < 6) {
        healthStatus = 'Critical'
        healthColor = [239, 68, 68] // Red
        healthScore = 25
      } else if (forecasts.projectedRunway < 12) {
        healthStatus = 'Caution'
        healthColor = [245, 158, 11] // Yellow
        healthScore = 50
      } else if (forecasts.projectedRunway < 18) {
        healthStatus = 'Good'
        healthColor = [59, 130, 246] // Blue
        healthScore = 75
      }
      
      // Health status card
      pdf.setFillColor(...healthColor)
      pdf.rect(20, yPos, pageWidth - 40, 35, 'F')
      
      pdf.setTextColor(255, 255, 255)
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'bold')
      pdf.text(`Financial Health: ${healthStatus}`, 30, yPos + 15)
      
      pdf.setFontSize(12)
      pdf.setFont('helvetica', 'normal')
      pdf.text(`Health Score: ${healthScore}/100`, 30, yPos + 25)
      
      yPos += 45
      
      // Risk Assessment
      pdf.setFontSize(12)
      pdf.setFont('helvetica', 'bold')
      pdf.setTextColor(0, 0, 0)
      pdf.text('Risk Factors:', 20, yPos)
      yPos += 10
      
      const riskFactors = []
      if (forecasts.projectedRunway < 12) riskFactors.push('• Short runway - consider fundraising or cost reduction')
      if (forecasts.profitMargin < 10) riskFactors.push('• Low profit margins - optimize pricing or reduce costs')
      if (scenario.marketingSpend > scenario.initialCash * 0.3) riskFactors.push('• High marketing spend relative to cash reserves')
      if (riskFactors.length === 0) riskFactors.push('• No significant risk factors identified')
      
      pdf.setFontSize(10)
      pdf.setFont('helvetica', 'normal')
      riskFactors.forEach(risk => {
        pdf.text(risk, 25, yPos)
        yPos += 10
      })
      
      yPos += 10
      
      // Footer
      pdf.setFontSize(8)
      pdf.setTextColor(...secondaryColor)
      pdf.text(`Generated by ${APP_CONFIG.name} - ${APP_CONFIG.tagline}`, 20, pageHeight - 20)
      pdf.text(`Report ID: RPT-${Date.now()}`, pageWidth - 20, pageHeight - 20, { align: 'right' })
      pdf.text('Confidential Financial Analysis', pageWidth / 2, pageHeight - 10, { align: 'center' })
      
      // Save the PDF
      const fileName = `${APP_CONFIG.name.toLowerCase().replace(' ', '-')}-financial-report-${new Date().toISOString().split('T')[0]}.pdf`
      pdf.save(fileName)
      
      onReportGenerated()
      
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF report. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const shareReport = async () => {
    // Create a simple text version for sharing
    const reportText = `
${APP_CONFIG.name} Financial Report
Generated: ${new Date().toLocaleDateString()}

SCENARIO OVERVIEW
Team Size: ${scenario.employees} employees
Product Price: $${scenario.productPrice}
Marketing Spend: $${scenario.marketingSpend.toLocaleString()}/month
Initial Cash: $${scenario.initialCash.toLocaleString()}

FINANCIAL FORECAST
Projected Runway: ${forecasts.projectedRunway} months
Monthly Burn Rate: $${forecasts.monthlyBurnRate.toLocaleString()}
Monthly Revenue: $${forecasts.projectedRevenue.toLocaleString()}
Profit Margin: ${forecasts.profitMargin}%
Break-even Point: ${forecasts.breakEvenPoint} months

Generated by ${APP_CONFIG.name}
    `.trim()
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${APP_CONFIG.name} Financial Report`,
          text: reportText,
        })
      } catch (err) {
        console.log('Share cancelled')
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(reportText)
      alert('Report copied to clipboard!')
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Generate Professional Report</h2>
      
      <div className="space-y-4">
        <p className="text-gray-600">
          Generate a comprehensive PDF financial report with your company logo, interactive charts, 
          and visual analytics. Features professional diagrams including cost breakdown pie charts 
          and revenue projection graphs. Perfect for investor presentations and stakeholder meetings.
        </p>
        
        <div className="flex space-x-3">
          <button
            onClick={generatePDFReport}
            disabled={isGenerating}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
              isGenerating
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isGenerating ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
                <span>Generating PDF...</span>
              </div>
            ) : (
              '📄 Generate PDF Report'
            )}
          </button>
          
          <button
            onClick={shareReport}
            className="py-3 px-4 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors"
          >
            📤 Share
          </button>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">📊 Enhanced PDF Report Features</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Professional layout with {APP_CONFIG.name} logo integration</li>
            <li>• Interactive pie chart showing cost breakdown analysis</li>
            <li>• Revenue vs. cost projection bar charts</li>
            <li>• Visual financial health assessment with color-coded metrics</li>
            <li>• AI-generated insights and strategic recommendations</li>
            <li>• Risk factor analysis and mitigation strategies</li>
            <li>• Executive summary with key performance indicators</li>
            <li>• Investor-ready formatting with professional branding</li>
          </ul>
        </div>
        
        <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded">
          <strong>💡 Pro Tip:</strong> Add your company logo by uploading it to the app settings. 
          The PDF will automatically include your branding for a professional presentation.
        </div>
      </div>
    </div>
  )
}