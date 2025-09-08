import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Clock, Target, BarChart3 } from 'lucide-react';

export const Forecasts: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Market Forecasts</h1>
        <p className="text-muted-foreground">
          AI-powered predictions and market analysis
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Short Term</span>
            </CardTitle>
            <CardDescription>15min - 1hour predictions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-green-600">+2.4%</div>
              <div className="text-sm text-muted-foreground">Next 1 hour</div>
              <div className="text-xs text-muted-foreground">87% confidence</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Medium Term</span>
            </CardTitle>
            <CardDescription>4hour - 1day predictions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-primary">+5.8%</div>
              <div className="text-sm text-muted-foreground">Next 24 hours</div>
              <div className="text-xs text-muted-foreground">72% confidence</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Long Term</span>
            </CardTitle>
            <CardDescription>1week - 1month predictions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-yellow-600">+12.3%</div>
              <div className="text-sm text-muted-foreground">Next 30 days</div>
              <div className="text-xs text-muted-foreground">58% confidence</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>Detailed Analysis</span>
          </CardTitle>
          <CardDescription>Comprehensive market forecast breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Detailed forecast charts will appear here</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
