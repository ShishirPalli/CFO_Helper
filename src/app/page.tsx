'use client'

import { useState } from 'react'
import Link from 'next/link'
import { APP_CONFIG } from '@/lib/config'

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="relative bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            {/* Logo - Compact */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img 
                  src={APP_CONFIG.logo.src} 
                  alt={APP_CONFIG.logo.alt}
                  width={40}
                  height={40}
                  className="rounded-lg shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">{APP_CONFIG.name}</h1>
                <p className="text-xs text-blue-600 font-medium">{APP_CONFIG.tagline}</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <Link 
                href={APP_CONFIG.urls.login}
                className="text-gray-600 hover:text-gray-900 transition-colors px-3 py-2 text-sm font-medium"
              >
                Sign In
              </Link>
              <Link 
                href={APP_CONFIG.urls.signup}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-4">
                <Link href={APP_CONFIG.urls.login} className="text-gray-600 hover:text-gray-900">
                  Sign In
                </Link>
                <Link href={APP_CONFIG.urls.signup} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center">
                  Get Started
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto w-full">
          <div className="text-center max-w-5xl mx-auto">
            {/* Hero Logo */}
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="relative">
                <img 
                  src={APP_CONFIG.logo.src} 
                  alt={APP_CONFIG.logo.alt}
                  width={100}
                  height={100}
                  className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-2xl border-4 border-white"
                />
                <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs sm:text-sm font-bold">AI</span>
                </div>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Smart Financial Decisions,{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Simplified
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto px-4">
              The AI-powered CFO helper that simulates budget scenarios and provides clear
              financial outcomes for <span className="font-semibold text-blue-600">startups</span>, 
              <span className="font-semibold text-green-600"> small businesses</span>, and 
              <span className="font-semibold text-purple-600"> event organizers</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center px-4">
              <Link 
                href={APP_CONFIG.urls.signup}
                className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 sm:px-8 md:px-10 lg:px-12 py-3 sm:py-4 md:py-5 rounded-xl text-base sm:text-lg md:text-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
              >
                <span className="flex items-center justify-center">
                  Start Free Trial
                  <svg className="ml-2 md:ml-3 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
              </Link>
              <Link 
                href={APP_CONFIG.urls.login}
                className="border-2 border-gray-300 text-gray-700 px-6 sm:px-8 md:px-10 lg:px-12 py-3 sm:py-4 md:py-5 rounded-xl text-base sm:text-lg md:text-xl font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 bg-white shadow-md hover:shadow-lg w-full sm:w-auto"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Financial Planning
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From scenario planning to professional reports, get all the tools you need to make informed financial decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {APP_CONFIG.features.map((feature, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Perfect for Every Business Stage
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get instant answers to your most important financial questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="text-lg font-bold mb-3 text-pink-600">Startups</h3>
              <p className="text-gray-700 mb-4 font-medium text-sm italic">
                "If I hire 2 more engineers, can I survive 6 months?"
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center"><span className="w-2 h-2 bg-pink-400 rounded-full mr-2"></span>Runway calculations</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-pink-400 rounded-full mr-2"></span>Hiring impact analysis</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-pink-400 rounded-full mr-2"></span>Investor-ready reports</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-3xl mb-3">🎭</div>
              <h3 className="text-lg font-bold mb-3 text-blue-600">Event Organizers</h3>
              <p className="text-gray-700 mb-4 font-medium text-sm italic">
                "If we spend ₹10,000 extra on marketing, what's left for prizes?"
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>Budget allocation</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>Marketing ROI analysis</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>Prize fund planning</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-3xl mb-3">🏢</div>
              <h3 className="text-lg font-bold mb-3 text-green-600">Small Businesses</h3>
              <p className="text-gray-700 mb-4 font-medium text-sm italic">
                "If I increase price by 10%, what happens to profit?"
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-center"><span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>Pricing optimization</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>Profit margin analysis</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>Growth planning</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, Usage-Based Pricing
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Pay only for what you use. No monthly fees, no hidden costs.
          </p>

          <div className="max-w-lg mx-auto bg-gray-50 p-8 rounded-xl">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Scenario Simulation</span>
                <span className="font-semibold text-blue-600">${APP_CONFIG.pricing.scenarioRate.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Report Generation</span>
                <span className="font-semibold text-blue-600">${APP_CONFIG.pricing.reportRate.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-8">
              <Link 
                href={APP_CONFIG.urls.signup}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-block"
              >
                Start Using {APP_CONFIG.name}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <img 
                src={APP_CONFIG.logo.src} 
                alt={APP_CONFIG.logo.alt}
                width={50}
                height={50}
                className="rounded-lg"
              />
              <div>
                <h3 className="text-xl font-bold">{APP_CONFIG.name}</h3>
                <p className="text-gray-400 text-sm">{APP_CONFIG.tagline}</p>
              </div>
            </div>
            <div className="text-gray-400 text-sm">
              © 2025 {APP_CONFIG.name}. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}