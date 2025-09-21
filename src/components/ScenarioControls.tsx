'use client'

import { useState } from 'react'
import { FinancialScenario } from '@/lib/financialModels'

interface CustomControl {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix: string;
  suffix: string;
}

interface ScenarioControlsProps {
  scenario: FinancialScenario;
  onScenarioChange: (scenario: FinancialScenario) => void;
}

export default function ScenarioControls({ scenario, onScenarioChange }: ScenarioControlsProps) {
  const [localScenario, setLocalScenario] = useState(scenario)
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [customControls, setCustomControls] = useState<CustomControl[]>([])
  const [newControl, setNewControl] = useState({
    label: '',
    value: 0,
    min: 0,
    max: 100,
    step: 1,
    prefix: '',
    suffix: ''
  })

  const handleSliderChange = (field: keyof FinancialScenario, value: number) => {
    const newScenario = { ...localScenario, [field]: value }
    setLocalScenario(newScenario)
    onScenarioChange(newScenario)
  }

  const SliderControl = ({ 
    label, 
    field, 
    min, 
    max, 
    step = 1, 
    prefix = '',
    suffix = '' 
  }: {
    label: string;
    field: keyof FinancialScenario;
    min: number;
    max: number;
    step?: number;
    prefix?: string;
    suffix?: string;
  }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <span className="text-sm font-semibold text-blue-600">
          {prefix}{localScenario[field].toLocaleString()}{suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={localScenario[field]}
        onChange={(e) => handleSliderChange(field, Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{prefix}{min.toLocaleString()}{suffix}</span>
        <span>{prefix}{max.toLocaleString()}{suffix}</span>
      </div>
    </div>
  )

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Scenario Controls</h2>
      
      <div className="space-y-6">
        <SliderControl
          label="Team Size"
          field="employees"
          min={1}
          max={50}
          suffix=" people"
        />

        <SliderControl
          label="Product Price"
          field="productPrice"
          min={10}
          max={500}
          step={5}
          prefix="$"
        />

        <SliderControl
          label="Marketing Spend"
          field="marketingSpend"
          min={0}
          max={50000}
          step={1000}
          prefix="$"
          suffix="/month"
        />

        <SliderControl
          label="Initial Cash"
          field="initialCash"
          min={100000}
          max={2000000}
          step={50000}
          prefix="$"
        />

        {/* Custom Controls Button */}
        <button
          onClick={() => setShowCustomForm(!showCustomForm)}
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          {showCustomForm ? 'Hide Custom Controls' : 'Add Custom Controls'}
        </button>

        {/* Custom Controls Form */}
        {showCustomForm && (
          <div className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <h3 className="text-sm font-semibold text-blue-900 mb-4">Custom Financial Controls</h3>
            
            {/* Existing Custom Controls */}
            {customControls.map((control) => (
              <div key={control.id} className="mb-4 p-3 bg-white rounded border">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-gray-700">{control.label}</label>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold text-blue-600">
                      {control.prefix}{control.value.toLocaleString()}{control.suffix}
                    </span>
                    <button
                      onClick={() => setCustomControls(prev => prev.filter(c => c.id !== control.id))}
                      className="text-red-500 hover:text-red-700 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={control.value}
                  onChange={(e) => {
                    const newValue = Number(e.target.value)
                    setCustomControls(prev => 
                      prev.map(c => c.id === control.id ? { ...c, value: newValue } : c)
                    )
                  }}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{control.prefix}{control.min.toLocaleString()}{control.suffix}</span>
                  <span>{control.prefix}{control.max.toLocaleString()}{control.suffix}</span>
                </div>
              </div>
            ))}

            {/* Add New Control Form */}
            <div className="space-y-3 p-3 bg-gray-50 rounded border">
              <h4 className="text-xs font-medium text-gray-600 uppercase">Add New Control</h4>
              
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Control Label"
                  value={newControl.label}
                  onChange={(e) => setNewControl(prev => ({ ...prev, label: e.target.value }))}
                  className="px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Initial Value"
                  value={newControl.value}
                  onChange={(e) => setNewControl(prev => ({ ...prev, value: Number(e.target.value) }))}
                  className="px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Min Value"
                  value={newControl.min}
                  onChange={(e) => setNewControl(prev => ({ ...prev, min: Number(e.target.value) }))}
                  className="px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Max Value"
                  value={newControl.max}
                  onChange={(e) => setNewControl(prev => ({ ...prev, max: Number(e.target.value) }))}
                  className="px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Prefix (e.g., $)"
                  value={newControl.prefix}
                  onChange={(e) => setNewControl(prev => ({ ...prev, prefix: e.target.value }))}
                  className="px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Suffix (e.g., /month)"
                  value={newControl.suffix}
                  onChange={(e) => setNewControl(prev => ({ ...prev, suffix: e.target.value }))}
                  className="px-2 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              
              <button
                onClick={() => {
                  if (newControl.label.trim()) {
                    const control: CustomControl = {
                      id: Date.now().toString(),
                      ...newControl
                    }
                    setCustomControls(prev => [...prev, control])
                    setNewControl({
                      label: '',
                      value: 0,
                      min: 0,
                      max: 100,
                      step: 1,
                      prefix: '',
                      suffix: ''
                    })
                  }
                }}
                disabled={!newControl.label.trim()}
                className="w-full py-1 px-3 text-sm bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded transition-colors"
              >
                Add Control
              </button>
            </div>

            {/* Predefined Quick Add Options */}
            <div className="mt-3">
              <h4 className="text-xs font-medium text-gray-600 uppercase mb-2">Quick Add</h4>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    const control: CustomControl = {
                      id: Date.now().toString(),
                      label: 'R&D Budget',
                      value: 5000,
                      min: 0,
                      max: 50000,
                      step: 1000,
                      prefix: '$',
                      suffix: '/month'
                    }
                    setCustomControls(prev => [...prev, control])
                  }}
                  className="py-1 px-2 text-xs bg-purple-100 hover:bg-purple-200 text-purple-700 rounded"
                >
                  + R&D Budget
                </button>
                <button
                  onClick={() => {
                    const control: CustomControl = {
                      id: Date.now().toString(),
                      label: 'Office Rent',
                      value: 8000,
                      min: 0,
                      max: 30000,
                      step: 500,
                      prefix: '$',
                      suffix: '/month'
                    }
                    setCustomControls(prev => [...prev, control])
                  }}
                  className="py-1 px-2 text-xs bg-green-100 hover:bg-green-200 text-green-700 rounded"
                >
                  + Office Rent
                </button>
                <button
                  onClick={() => {
                    const control: CustomControl = {
                      id: Date.now().toString(),
                      label: 'Customer Acquisition Cost',
                      value: 50,
                      min: 10,
                      max: 500,
                      step: 10,
                      prefix: '$',
                      suffix: '/customer'
                    }
                    setCustomControls(prev => [...prev, control])
                  }}
                  className="py-1 px-2 text-xs bg-orange-100 hover:bg-orange-200 text-orange-700 rounded"
                >
                  + CAC
                </button>
                <button
                  onClick={() => {
                    const control: CustomControl = {
                      id: Date.now().toString(),
                      label: 'Revenue Growth Rate',
                      value: 15,
                      min: 0,
                      max: 100,
                      step: 5,
                      prefix: '',
                      suffix: '%/month'
                    }
                    setCustomControls(prev => [...prev, control])
                  }}
                  className="py-1 px-2 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded"
                >
                  + Growth Rate
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reset Button */}
        <button
          onClick={() => {
            const defaultScenario: FinancialScenario = {
              employees: 5,
              monthlyBudget: 50000,
              productPrice: 100,
              marketingSpend: 10000,
              currentRunway: 12,
              initialCash: 600000,
            }
            setLocalScenario(defaultScenario)
            onScenarioChange(defaultScenario)
          }}
          className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
        >
          Reset to Default
        </button>

        {/* Quick Scenarios */}
        <div className="border-t pt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Scenarios</h3>
          <div className="space-y-2">
            <button
              onClick={() => {
                const startupScenario: FinancialScenario = {
                  employees: 3,
                  monthlyBudget: 30000,
                  productPrice: 50,
                  marketingSpend: 5000,
                  currentRunway: 12,
                  initialCash: 300000,
                }
                setLocalScenario(startupScenario)
                onScenarioChange(startupScenario)
              }}
              className="w-full py-2 px-3 text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md transition-colors"
            >
              Early Startup
            </button>
            <button
              onClick={() => {
                const growthScenario: FinancialScenario = {
                  employees: 15,
                  monthlyBudget: 120000,
                  productPrice: 200,
                  marketingSpend: 20000,
                  currentRunway: 18,
                  initialCash: 1500000,
                }
                setLocalScenario(growthScenario)
                onScenarioChange(growthScenario)
              }}
              className="w-full py-2 px-3 text-sm bg-green-50 hover:bg-green-100 text-green-700 rounded-md transition-colors"
            >
              Growth Stage
            </button>
            <button
              onClick={() => {
                const eventScenario: FinancialScenario = {
                  employees: 2,
                  monthlyBudget: 15000,
                  productPrice: 25,
                  marketingSpend: 8000,
                  currentRunway: 6,
                  initialCash: 100000,
                }
                setLocalScenario(eventScenario)
                onScenarioChange(eventScenario)
              }}
              className="w-full py-2 px-3 text-sm bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-md transition-colors"
            >
              Event Organizer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}