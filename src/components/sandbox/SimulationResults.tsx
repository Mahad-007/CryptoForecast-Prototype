import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, DollarSign, Percent, Target } from 'lucide-react';

interface SimulationResultsProps {
  results: {
    data: Array<{
      time: string;
      portfolioValue: number;
      bitcoinPrice: number;
      trades: number;
    }>;
    summary: {
      totalReturn: number;
      totalTrades: number;
      winRate: number;
      maxDrawdown: number;
      sharpeRatio: number;
      finalValue: number;
    };
  } | null;
  isRunning: boolean;
}

export const SimulationResults: React.FC<SimulationResultsProps> = ({ results, isRunning }) => {
  if (isRunning) {
    return (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
            <p className="text-muted-foreground">Running simulation...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!results) {
    return (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <Target className="h-12 w-12 text-muted-foreground mx-auto" />
            <p className="text-muted-foreground">Select a historical period and run a simulation to see results</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const { data, summary } = results;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Final Value</p>
                <p className="text-lg font-bold">${summary.finalValue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              {summary.totalReturn > 0 ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
              <div>
                <p className="text-sm text-muted-foreground">Total Return</p>
                <p className={`text-lg font-bold ${summary.totalReturn > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {summary.totalReturn > 0 ? '+' : ''}{summary.totalReturn.toFixed(2)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Win Rate</p>
                <p className="text-lg font-bold">{(summary.winRate * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Percent className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Sharpe Ratio</p>
                <p className="text-lg font-bold">{summary.sharpeRatio.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Performance</CardTitle>
          <CardDescription>
            Portfolio value vs Bitcoin price over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="time" 
                  className="text-muted-foreground"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  className="text-muted-foreground"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px',
                  }}
                  formatter={(value: number, name: string) => [
                    `$${value.toLocaleString()}`,
                    name === 'portfolioValue' ? 'Portfolio Value' : 'Bitcoin Price'
                  ]}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="portfolioValue"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.2}
                  name="Portfolio Value"
                />
                <Line
                  type="monotone"
                  dataKey="bitcoinPrice"
                  stroke="hsl(var(--muted-foreground))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Bitcoin Price"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Trading Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Total Trades</span>
              <span className="text-sm font-medium">{summary.totalTrades}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Max Drawdown</span>
              <span className="text-sm font-medium text-red-600">{summary.maxDrawdown.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Trades per Hour</span>
              <span className="text-sm font-medium">{(summary.totalTrades / (data.length / 4)).toFixed(1)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Risk Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Volatility</span>
              <span className="text-sm font-medium">High</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Risk Score</span>
              <span className="text-sm font-medium">{summary.sharpeRatio > 1 ? 'Low' : summary.sharpeRatio > 0.5 ? 'Medium' : 'High'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Strategy Rating</span>
              <span className="text-sm font-medium">{summary.totalReturn > 10 ? 'Excellent' : summary.totalReturn > 0 ? 'Good' : 'Poor'}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
