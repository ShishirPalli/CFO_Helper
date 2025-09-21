# CFO Helper - AI-Powered Financial Decision Platform

![CFO Helper Logo](public/logo.png)

**Smart Financial Decisions, Simplified**

![React](https://img.shields.io/badge/React-18-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript) ![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-blue?logo=tailwindcss)

CFO Helper is a modern AI-powered financial platform that simulates budget scenarios and provides clear financial outcomes for startups, small businesses, and event organizers. With interactive scenario controls, real-time forecasting, and professional report generation, CFO Helper empowers teams to make informed financial decisions with confidence.

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [Financial Models](#-financial-models)
- [Authentication](#-authentication)
- [API Integration](#-api-integration)
- [PDF Report Generation](#-pdf-report-generation)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🎯 Smart Scenario Planning
- **Interactive Controls**: Dynamic sliders for team size, pricing, marketing spend
- **Real-time Forecasting**: Instant calculations of runway, burn rate, and profitability
- **Custom Scenarios**: Build and save custom financial scenarios
- **Quick Presets**: Startup, Growth Stage, and Event Organizer templates

### 🤖 AI-Powered Insights
- **Intelligent Recommendations**: Context-aware financial advice based on your data
- **Risk Assessment**: Automated identification of financial risks and mitigation strategies
- **Performance Optimization**: AI-driven suggestions for improving financial health
- **Market-Based Insights**: Recommendations aligned with industry best practices

### 📊 Professional Reporting
- **Visual Analytics**: Interactive pie charts and bar graphs for cost breakdown
- **PDF Generation**: Investor-ready reports with company branding
- **Export Options**: Download and share comprehensive financial reports
- **Executive Summaries**: High-level overviews perfect for stakeholder meetings

### 💰 Usage-Based Pricing
- **Transparent Billing**: $0.10 per scenario simulation, $2.00 per report
- **Flexprice Integration**: Modern usage-based billing with real-time tracking
- **Usage Analytics**: Monitor costs and optimize usage patterns
- **Flexible Plans**: Pay only for what you use

### 📈 Live Data Integration
- **Pathway Streaming**: Real-time financial data updates
- **Market Conditions**: Live market data integration for accurate forecasting
- **Dynamic Updates**: Scenarios automatically adjust to changing conditions
- **Data Synchronization**: Seamless integration with external financial data sources

### 🎨 Modern User Experience
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Professional UI**: Clean, intuitive interface built with Tailwind CSS
- **Dark/Light Themes**: Beautiful theme system with smooth transitions
- **Accessibility**: WCAG compliant design for inclusive user experience

## 🛠 Technology Stack

### Frontend
- **Next.js 14**: Modern React framework with App Router
- **React 18**: Latest React with hooks and concurrent features
- **TypeScript**: Type-safe development environment
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development

### UI Components & Design
- **Custom Components**: Modular, reusable React components
- **Responsive Layout**: Mobile-first design with breakpoint-specific styling
- **Robot Logo Integration**: Custom branding throughout the application
- **Form Handling**: React Hook Form with comprehensive validation

### Financial Engine
- **TypeScript Classes**: Robust financial calculation models
- **Real-time Calculations**: Instant scenario analysis and forecasting
- **AI Recommendations**: Intelligent insights based on financial patterns
- **Custom Metrics**: Comprehensive financial health assessments

### Reporting & Visualization
- **jsPDF**: Professional PDF generation with charts and branding
- **Chart.js**: Interactive charts for visual data representation
- **HTML2Canvas**: Chart rendering for PDF inclusion
- **Custom Visualizations**: Pie charts, bar graphs, and financial metrics

### Backend Integration
- **Mock APIs**: Simulated backend services for development
- **Flexprice SDK**: Usage-based billing integration
- **Pathway Client**: Live data streaming simulation
- **Local Storage**: Client-side data persistence

## 📂 Project Structure

```
CFO_HELPER/
├── public/                          # Static assets
│   ├── logo.png                     # CFO Helper robot logo
│   └── favicon.ico                  # Application favicon
│
├── src/                            # Source code
│   ├── app/                        # Next.js App Router pages
│   │   ├── auth/                   # Authentication pages
│   │   │   ├── login/
│   │   │   │   └── page.tsx        # Login page
│   │   │   └── signup/
│   │   │       └── page.tsx        # Registration page
│   │   ├── dashboard/
│   │   │   └── page.tsx            # Main dashboard
│   │   ├── globals.css             # Global styles
│   │   ├── layout.tsx              # Root layout
│   │   └── page.tsx                # Landing page
│   │
│   ├── components/                 # Reusable components
│   │   ├── ScenarioControls.tsx    # Interactive financial controls
│   │   ├── FinancialForecast.tsx   # Real-time forecast display
│   │   ├── ReportGenerator.tsx     # PDF report generation
│   │   ├── UsageTracking.tsx       # Billing and usage display
│   │   ├── PathwayData.tsx         # Live data integration
│   │   └── Header.tsx              # Navigation header
│   │
│   ├── contexts/                   # React contexts
│   │   └── AuthContext.tsx         # Authentication state management
│   │
│   ├── lib/                        # Core libraries
│   │   ├── financialModels.ts      # Financial calculation engine
│   │   ├── auth.ts                 # Authentication service
│   │   ├── config.ts               # Application configuration
│   │   ├── flexprice.ts            # Billing integration
│   │   └── pathway.ts              # Data streaming client
│   │
│   └── types/                      # TypeScript type definitions
│       └── financial.ts            # Financial data types
│
├── .github/                        # GitHub configuration
│   └── copilot-instructions.md     # Copilot development guidelines
│
├── package.json                    # Dependencies and scripts
├── tailwind.config.ts              # Tailwind CSS configuration
├── next.config.js                  # Next.js configuration
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Modern web browser

### Quick Start

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/cfo-helper.git
cd CFO_HELPER
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
```

3. **Start the development server:**
```bash
npm run dev
# or
yarn dev
```

4. **Access the application:**
```
Open http://localhost:3000
```

### Environment Setup

Create a `.env.local` file in the root directory:

```env
# Application Configuration
NEXT_PUBLIC_APP_NAME="CFO Helper"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_BILLING=true
```

## 💻 Usage

### Getting Started

1. **Landing Page:**
   - Visit the homepage to learn about CFO Helper
   - Explore features and pricing information
   - Click "Get Started" to begin

2. **Authentication:**
   - Sign up with name, email, company, and role
   - Use demo credentials: `demo@cfohelper.com` / `demo123`
   - Access the dashboard after successful login

3. **Dashboard Overview:**
   - View scenario controls and real-time forecasts
   - Monitor usage and billing information
   - Access AI-powered recommendations

### Financial Scenario Planning

#### Creating Scenarios
```typescript
// Example scenario configuration
const scenario: FinancialScenario = {
  employees: 5,
  productPrice: 99,
  marketingSpend: 10000,
  initialCash: 600000,
  customControls: [
    { name: "R&D Spend", value: 5000, type: "currency" },
    { name: "Growth Rate", value: 15, type: "percentage" }
  ]
};
```

#### Using Quick Presets
- **Startup Mode**: 2-5 employees, moderate spending
- **Growth Stage**: 10-50 employees, aggressive marketing
- **Event Organizer**: Project-based financial planning

#### Custom Controls
- Add custom financial metrics
- Configure currency and percentage fields
- Save and reuse across scenarios

### Real-time Forecasting

The application provides instant calculations for:

- **Projected Runway**: Months of operation based on current burn rate
- **Monthly Burn Rate**: Total monthly expenses
- **Projected Revenue**: Expected monthly income
- **Profit Margin**: Profitability percentage
- **Break-even Point**: Timeline to profitability

### AI-Powered Recommendations

CFO Helper analyzes your scenarios and provides:

- **Cost Optimization**: Suggestions for reducing expenses
- **Revenue Growth**: Strategies for increasing income
- **Risk Mitigation**: Identification of financial risks
- **Industry Benchmarks**: Comparisons with similar businesses

## 🔧 Financial Models

### Core Classes

```typescript
// Financial Scenario Interface
interface FinancialScenario {
  employees: number;
  productPrice: number;
  marketingSpend: number;
  initialCash: number;
  customControls?: CustomControl[];
}

// Financial Forecasts Interface
interface FinancialForecasts {
  projectedRunway: number;
  monthlyBurnRate: number;
  projectedRevenue: number;
  profitMargin: number;
  breakEvenPoint: number;
}

// Financial Calculator Class
class FinancialCalculator {
  static calculateForecasts(scenario: FinancialScenario): FinancialForecasts;
  static generateRecommendations(scenario: FinancialScenario, forecasts: FinancialForecasts): string[];
  static assessFinancialHealth(forecasts: FinancialForecasts): HealthAssessment;
}
```

### Calculation Engine

The financial engine performs real-time calculations based on:

- **Personnel Costs**: Employee count × average salary
- **Operating Expenses**: Marketing spend + overhead costs
- **Revenue Projections**: Product price × customer acquisition models
- **Cash Flow Analysis**: Monthly inflows vs. outflows
- **Scenario Modeling**: What-if analysis with variable inputs

## 🔐 Authentication

CFO Helper uses a mock authentication system for development:

### Authentication Flow
```typescript
// Sign Up
const signupData = {
  name: "John Doe",
  email: "john@example.com",
  password: "securepassword",
  company: "Startup Inc",
  role: "Founder"
};

// Sign In
const loginCredentials = {
  email: "demo@cfohelper.com",
  password: "demo123"
};
```

### Protected Routes
All dashboard routes are protected using the AuthContext:

```typescript
// Protected route wrapper
<AuthProvider>
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
</AuthProvider>
```

### Demo Credentials
For testing and demonstration:
- **Email**: `demo@cfohelper.com`
- **Password**: `demo123`

## 🔌 API Integration

### Flexprice Billing Integration

```typescript
// Usage tracking
const flexprice = new FlexpriceSDK({
  apiKey: process.env.FLEXPRICE_API_KEY,
  baseURL: 'https://api.flexprice.com'
});

// Track scenario generation
await flexprice.track({
  event: 'scenario_generated',
  userId: user.id,
  amount: 0.10, // $0.10 per scenario
  currency: 'USD'
});

// Track report generation
await flexprice.track({
  event: 'report_generated',
  userId: user.id,
  amount: 2.00, // $2.00 per report
  currency: 'USD'
});
```

### Pathway Data Streaming

```typescript
// Real-time data integration
const pathwayClient = new PathwayClient({
  endpoint: 'ws://pathway-api.com/stream'
});

// Subscribe to market data
pathwayClient.subscribe('market-conditions', (data) => {
  updateScenarioWithMarketData(data);
});
```

## 📄 PDF Report Generation

### Enhanced PDF Features

CFO Helper generates professional PDF reports with:

- **Company Branding**: Logo integration and custom styling
- **Visual Analytics**: Pie charts for cost breakdown analysis
- **Revenue Projections**: Bar charts showing growth trends
- **Executive Summary**: High-level financial overview
- **AI Insights**: Automated recommendations and risk assessment

### Report Generation Process

```typescript
// Generate comprehensive PDF report
const generateReport = async (scenario: FinancialScenario, forecasts: FinancialForecasts) => {
  const pdf = new jsPDF();
  
  // Add company logo
  const logoBase64 = await imageToBase64('/logo.png');
  pdf.addImage(logoBase64, 'PNG', 15, 10, 30, 30);
  
  // Generate charts
  const pieChart = await createPieChart(scenario);
  const barChart = await createBarChart(forecasts);
  
  // Add visual elements
  pdf.addImage(pieChart, 'PNG', 20, 80, 70, 70);
  pdf.addImage(barChart, 'PNG', 20, 180, 125, 75);
  
  // Generate insights
  const recommendations = FinancialCalculator.generateRecommendations(scenario, forecasts);
  
  // Save and download
  pdf.save(`cfo-helper-financial-report-${new Date().toISOString().split('T')[0]}.pdf`);
};
```

### Chart Generation

The application creates professional charts using Canvas API:

- **Pie Charts**: Cost breakdown with percentages and legends
- **Bar Charts**: Revenue vs. cost projections with scaling
- **Metric Cards**: Color-coded financial health indicators
- **Professional Styling**: Consistent branding and typography

## 📸 Screenshots

*Note: Add actual screenshots of your application here*

- Landing page with hero section and features
- Dashboard with scenario controls and forecasts
- PDF report with charts and analytics
- Authentication pages with robot logo
- Mobile responsive design

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Process

1. **Fork the repository**
```bash
git fork https://github.com/yourusername/cfo-helper.git
```

2. **Create your feature branch**
```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes**
   - Follow TypeScript best practices
   - Use existing component patterns
   - Add proper error handling
   - Update documentation

4. **Test your changes**
```bash
npm run build
npm run lint
```

5. **Commit your changes**
```bash
git commit -m 'Add some amazing feature'
```

6. **Push to the branch**
```bash
git push origin feature/amazing-feature
```

7. **Open a Pull Request**
   - Describe your changes
   - Include screenshots for UI changes
   - Reference any related issues

### Code Style Guidelines

- Use TypeScript for all new files
- Follow existing naming conventions
- Implement comprehensive error handling
- Add appropriate comments and documentation
- Use Tailwind CSS for styling
- Follow React best practices

### Bug Reports

When reporting bugs, please include:

- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser and OS information
- Screenshots or error messages
- Console logs if applicable

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**CFO Helper** - Empowering financial decisions with AI-powered insights and professional reporting.

For support or questions, please contact [support@cfohelper.com](mailto:support@cfohelper.com).
- **Charts**: Built-in visualization components

## 🏃‍♂️ **Quick Start**

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CFO_HELPER
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔐 **Getting Started**

### Demo Access
Use these credentials to explore all features:
- **Email**: demo@cfowise.com
- **Password**: demo123

### Create New Account
1. Click "Get Started" on the homepage
2. Fill out the signup form
3. Access your personal dashboard immediately

### Navigation Flow
1. **Landing Page** (`/`) - Feature overview and pricing
2. **Authentication** (`/auth/login` or `/auth/signup`) - Secure access
3. **Dashboard** (`/dashboard`) - Main financial planning workspace

## 💰 **Billing Structure**

### Flexprice Integration
- **Scenario Simulation**: $0.10 per scenario tested
- **PDF Report Generation**: $2.00 per report exported
- **Real-time Usage Tracking**: Monitor costs as you work
- **Session-based Billing**: Pay only for what you use

### Usage Optimization Tips
- Use quick scenario presets to save time
- Generate PDF reports only for final decisions
- Test multiple scenarios to find optimal settings

## 📊 **Live Data Features**

### Pathway Integration
- **Market Data**: Real-time competitor pricing updates
- **Growth Metrics**: Market expansion rate monitoring
- **Cost Updates**: Live operational expense data
- **Automatic Adjustments**: Scenarios update with fresh market data

## 📄 **Professional PDF Reports**

### Report Features
- **CFOwise Branding**: Professional layout with app logo
- **Complete Analysis**: Scenario overview and financial forecasts
- **AI Insights**: Generated recommendations and key insights
- **Financial Health Assessment**: Color-coded status indicators
- **Investor Ready**: Perfect for presentations and stakeholder meetings

### Customization Ready
- Logo placeholder for your company branding
- Professional formatting suitable for any business context
- Downloadable PDF format for easy sharing

## 🧮 **Financial Calculation Engine**

### Core Models
```typescript
// Sophisticated financial calculations
const monthlyBurnRate = employeeCosts + marketingSpend + fixedCosts - revenue
const projectedRunway = initialCash / monthlyBurnRate
const profitMargin = ((revenue - costs) / revenue) * 100
const breakEvenPoint = initialCash / Math.abs(burnRate)
```

### AI Recommendation System
- **Runway Alerts**: Critical warnings when runway < 6 months
- **Cost Optimization**: Intelligent suggestions for reducing burn rate
- **Revenue Growth**: Pricing and marketing recommendations
- **Team Scaling**: Optimal hiring timing and impact analysis
- **Market Insights**: Competitor analysis and positioning advice

## 🎨 **App Branding**

### CFOwise Identity
- **Name**: CFOwise
- **Tagline**: "Smart Financial Decisions, Simplified"
- **Logo**: Professional briefcase icon (customizable)
- **Colors**: Modern blue, green, and purple palette
- **Typography**: Clean, professional Helvetica-based fonts

### Visual Design
- Gradient backgrounds for visual appeal
- Card-based layout for easy information consumption
- Color-coded status indicators for quick understanding
- Responsive design that works on all devices

## 🔧 **Development**

### Project Structure
```
src/
├── app/                    # Next.js app router
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main application
│   ├── page.tsx          # Landing page
│   └── layout.tsx        # Root layout
├── components/            # React components
│   ├── ScenarioControls.tsx
│   ├── FinancialDashboard.tsx
│   ├── ReportGenerator.tsx (PDF)
│   └── UsageTracker.tsx
├── contexts/             # React contexts
│   └── AuthContext.tsx  # Authentication state
├── lib/                  # Utilities and integrations
│   ├── auth.ts          # Authentication service
│   ├── config.ts        # App configuration
│   ├── financialModels.ts # Calculation engine
│   ├── flexprice.ts     # Billing integration
│   └── pathway.ts       # Live data integration
└── styles/              # CSS styles
```

### Key Features Implementation

#### Authentication System
- Protected routes with automatic redirects
- Session management with localStorage
- Demo credentials for instant access
- Form validation with react-hook-form

#### Financial Dashboard
- Real-time calculation updates
- Interactive slider controls
- AI-powered recommendations
- Visual cash flow projections

#### PDF Report Generation
- Professional layout with jsPDF
- Company branding integration
- Comprehensive financial analysis
- Downloadable and shareable format

## 🚀 **Deployment**

### Build for Production
```bash
npm run build
npm start
```

### Environment Configuration
- Configure Flexprice API keys for production billing
- Set up Pathway data streams for live market data
- Optimize for your hosting platform (Vercel, Netlify, etc.)

## 🧪 **Testing Guide**

### Authentication Testing
1. **Demo Login**: Use demo@cfowise.com / demo123
2. **New Registration**: Create account with valid email
3. **Route Protection**: Try accessing /dashboard without login
4. **Session Persistence**: Refresh browser and verify login state

### Financial Scenarios
1. **Default Scenario**: Test baseline calculations
2. **Edge Cases**: Zero employees, maximum budget settings
3. **Quick Presets**: Startup, Growth Stage, Event Organizer
4. **Live Data**: Verify automatic scenario updates

### Report Generation
1. **PDF Creation**: Generate and download professional reports
2. **Branding**: Verify CFOwise logo and formatting
3. **Content**: Check scenario data and recommendations
4. **Sharing**: Test share functionality

### Integration Testing
1. **Flexprice**: Verify billing event tracking
2. **Pathway**: Check live data connection status
3. **Usage Stats**: Monitor scenario and report counters

## 🎯 **Success Metrics**

### ✅ **Delivered Features**
- **Landing Page**: Professional, conversion-optimized homepage
- **Authentication**: Secure login/signup with demo access
- **Financial Planning**: Interactive scenario simulation
- **PDF Reports**: Professional, branded financial reports
- **Real-time Billing**: Transparent usage-based pricing
- **Live Data**: Market-driven scenario updates
- **AI Recommendations**: Context-aware financial advice

### 📈 **User Experience**
- Users can quickly understand financial impact of decisions
- Authentication is seamless with demo option
- Billing is transparent and usage-based
- PDF reports are investor-presentation ready
- Live data enhances decision-making accuracy

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Test thoroughly across all features
5. Submit a pull request

## 🆘 **Support & Demo**

### Demo Credentials
- **Email**: demo@cfowise.com
- **Password**: demo123

### Navigation
- **Landing**: http://localhost:3000
- **Login**: http://localhost:3000/auth/login
- **Signup**: http://localhost:3000/auth/signup
- **Dashboard**: http://localhost:3000/dashboard (requires login)

## 📝 **License**

This project is licensed under the MIT License.

---

**CFOwise** - Making financial decisions clearer, one scenario at a time. �📊✨

*Ready for your company logo! The PDF reports include a placeholder for your branding to make every report professionally yours.*