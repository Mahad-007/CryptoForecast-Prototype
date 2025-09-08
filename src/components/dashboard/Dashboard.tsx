import React from 'react';
import { ForecastChart } from './ForecastChart';
import { RiskAlert } from './RiskAlert';
import { WhyNowExplanation } from './WhyNowExplanation';

export const Dashboard: React.FC = () => {
  // Mock data for demonstration
  const riskData = {
    volatilityScore: 75,
    riskLevel: 'high' as const,
    hedgeSuggestion: 'Consider implementing a put option strategy to hedge against potential downward volatility. The current market conditions suggest increased risk of a 5-10% correction within the next 24 hours.'
  };

  const explanationData = {
    explanation: 'Our AI model has identified a strong bullish pattern emerging from the recent consolidation phase. The combination of increased institutional buying pressure, positive regulatory developments, and technical indicators suggests a high-probability upward movement in the next 4-6 hours.',
    confidence: 87,
    keyFactors: [
      'Institutional accumulation detected in last 2 hours',
      'RSI divergence indicates oversold conditions',
      'Volume spike suggests breakout momentum'
    ]
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="space-y-2 animate-slide-up">
        <h1 className="text-3xl font-bold text-foreground">Forecast Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time crypto market predictions powered by AI
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart - Takes up 2 columns on large screens */}
        <div className="lg:col-span-2 hover-lift">
          <ForecastChart />
        </div>

        {/* Risk Alert - Takes up 1 column */}
        <div className="lg:col-span-1 hover-lift">
          <RiskAlert {...riskData} />
        </div>
      </div>

      {/* Why Now Section - Full width */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WhyNowExplanation {...explanationData} />
        
        {/* Additional metrics or quick actions could go here */}
        <div className="space-y-4">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="text-2xl font-bold text-green-600">+2.4%</div>
              <div className="text-sm text-muted-foreground">24h Change</div>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="text-2xl font-bold text-primary">$45,230</div>
              <div className="text-sm text-muted-foreground">Current Price</div>
            </div>
          </div>

          {/* Market Sentiment */}
          <div className="p-4 rounded-lg bg-card border border-border">
            <h3 className="text-sm font-medium mb-2">Market Sentiment</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Bullish</span>
                <span>78%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="h-2 rounded-full bg-green-500" style={{ width: '78%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
