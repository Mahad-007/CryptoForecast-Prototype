import React from 'react';
import { AlertTriangle, Shield, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface RiskAlertProps {
  volatilityScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  hedgeSuggestion: string;
}

export const RiskAlert: React.FC<RiskAlertProps> = ({ 
  volatilityScore, 
  riskLevel, 
  hedgeSuggestion 
}) => {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600 dark:text-green-400';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'high': return 'text-red-600 dark:text-red-400';
      default: return 'text-muted-foreground';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'low': return <Shield className="h-5 w-5" />;
      case 'medium': return <AlertTriangle className="h-5 w-5" />;
      case 'high': return <AlertTriangle className="h-5 w-5" />;
      default: return <AlertTriangle className="h-5 w-5" />;
    }
  };

  const getVolatilityTrend = (score: number) => {
    if (score > 70) return { icon: TrendingUp, text: 'Rising', color: 'text-red-600' };
    if (score < 30) return { icon: TrendingDown, text: 'Falling', color: 'text-green-600' };
    return { icon: TrendingUp, text: 'Stable', color: 'text-yellow-600' };
  };

  const trend = getVolatilityTrend(volatilityScore);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          {getRiskIcon(riskLevel)}
          <span>Risk Assessment</span>
        </CardTitle>
        <CardDescription>
          Current market volatility and hedging recommendations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Volatility Score */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Volatility Score</span>
            <span className={`text-lg font-bold ${getRiskColor(riskLevel)}`}>
              {volatilityScore}/100
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                riskLevel === 'low' ? 'bg-green-500' :
                riskLevel === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${volatilityScore}%` }}
            />
          </div>
        </div>

        {/* Trend Indicator */}
        <div className="flex items-center space-x-2">
          <trend.icon className={`h-4 w-4 ${trend.color}`} />
          <span className="text-sm text-muted-foreground">
            Volatility is {trend.text.toLowerCase()}
          </span>
        </div>

        {/* Hedge Suggestion */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Hedge Suggestion</h4>
          <p className="text-sm text-muted-foreground">
            {hedgeSuggestion}
          </p>
          <Button size="sm" className="w-full">
            Apply Hedge Strategy
          </Button>
        </div>

        {/* Risk Level Badge */}
        <div className="flex justify-center">
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            riskLevel === 'low' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
            riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
            'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
          }`}>
            {riskLevel.toUpperCase()} RISK
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
