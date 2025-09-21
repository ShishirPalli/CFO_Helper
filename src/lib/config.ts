export const APP_CONFIG = {
  name: 'CFO Helper',
  tagline: 'Smart Financial Decisions, Simplified',
  description: 'The AI-powered CFO helper that simulates budget scenarios and provides clear financial outcomes for startups, small businesses, and event organizers.',
  version: '1.0.0',
  
  // URLs
  urls: {
    landing: '/',
    login: '/auth/login',
    signup: '/auth/signup',
    dashboard: '/dashboard',
  },

  // App features
  features: [
    {
      title: 'Smart Scenario Planning',
      description: 'Test "what-if" scenarios with interactive controls for team size, pricing, and spending.',
      icon: '🎯',
    },
    {
      title: 'AI-Powered Insights',
      description: 'Get intelligent recommendations based on your financial data and market conditions.',
      icon: '🤖',
    },
    {
      title: 'Professional Reports',
      description: 'Generate investor-ready financial reports in PDF format with your branding.',
      icon: '📊',
    },
    {
      title: 'Live Market Data',
      description: 'Real-time updates from market conditions to keep your scenarios current.',
      icon: '📈',
    },
    {
      title: 'Usage-Based Pricing',
      description: 'Pay only for what you use - $0.10 per scenario, $2.00 per report.',
      icon: '💰',
    },
    {
      title: 'Instant Forecasting',
      description: 'See immediate impact on runway, burn rate, and profitability.',
      icon: '⚡',
    },
  ],

  // Pricing
  pricing: {
    scenarioRate: 0.10,
    reportRate: 2.00,
    currency: 'USD',
  },

  // Demo credentials for testing
  demoCredentials: {
    email: 'demo@cfohelper.com',
    password: 'demo123',
  },

  // Logo configuration
  logo: {
    src: '/logo.png',
    alt: 'CFO Helper - AI Financial Assistant Robot',
    text: 'CFO Helper',
    width: 60,
    height: 60,
  },

  // Colors and styling
  theme: {
    primary: '#3B82F6', // Blue
    secondary: '#10B981', // Green
    accent: '#8B5CF6', // Purple
    background: '#F8FAFC',
    text: '#1F2937',
  },
};