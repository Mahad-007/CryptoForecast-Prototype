import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Mock data for demonstration
const mockData = [
  { time: '00:00', price: 45000, forecast15m: 45100, forecast1h: 45200, forecast4h: 45500 },
  { time: '01:00', price: 45100, forecast15m: 45200, forecast1h: 45300, forecast4h: 45600 },
  { time: '02:00', price: 45200, forecast15m: 45300, forecast1h: 45400, forecast4h: 45700 },
  { time: '03:00', price: 45300, forecast15m: 45400, forecast1h: 45500, forecast4h: 45800 },
  { time: '04:00', price: 45400, forecast15m: 45500, forecast1h: 45600, forecast4h: 45900 },
  { time: '05:00', price: 45500, forecast15m: 45600, forecast1h: 45700, forecast4h: 46000 },
  { time: '06:00', price: 45600, forecast15m: 45700, forecast1h: 45800, forecast4h: 46100 },
  { time: '07:00', price: 45700, forecast15m: 45800, forecast1h: 45900, forecast4h: 46200 },
  { time: '08:00', price: 45800, forecast15m: 45900, forecast1h: 46000, forecast4h: 46300 },
  { time: '09:00', price: 45900, forecast15m: 46000, forecast1h: 46100, forecast4h: 46400 },
  { time: '10:00', price: 46000, forecast15m: 46100, forecast1h: 46200, forecast4h: 46500 },
  { time: '11:00', price: 46100, forecast15m: 46200, forecast1h: 46300, forecast4h: 46600 },
];

export const ForecastChart: React.FC = () => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Bitcoin Price Forecast</CardTitle>
        <CardDescription>
          Multi-horizon predictions with confidence intervals
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="time" 
                className="text-muted-foreground"
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                className="text-muted-foreground"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
                formatter={(value: number, name: string) => [
                  `$${value.toLocaleString()}`,
                  name === 'price' ? 'Current Price' :
                  name === 'forecast15m' ? '15m Forecast' :
                  name === 'forecast1h' ? '1h Forecast' :
                  '4h Forecast'
                ]}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="price"
                stroke="hsl(var(--foreground))"
                strokeWidth={2}
                dot={false}
                name="Current Price"
              />
              <Line
                type="monotone"
                dataKey="forecast15m"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="15m Forecast"
              />
              <Line
                type="monotone"
                dataKey="forecast1h"
                stroke="hsl(var(--secondary-foreground))"
                strokeWidth={2}
                strokeDasharray="10 5"
                dot={false}
                name="1h Forecast"
              />
              <Line
                type="monotone"
                dataKey="forecast4h"
                stroke="hsl(var(--accent-foreground))"
                strokeWidth={2}
                strokeDasharray="15 5"
                dot={false}
                name="4h Forecast"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
