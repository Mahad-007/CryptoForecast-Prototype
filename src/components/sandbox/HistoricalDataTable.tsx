import React, { useState } from 'react';
import { Play, Calendar, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface HistoricalPeriod {
  id: string;
  name: string;
  dateRange: string;
  duration: string;
  priceChange: number;
  volatility: number;
  description: string;
  tags: string[];
}

const mockHistoricalData: HistoricalPeriod[] = [
  {
    id: '1',
    name: '2021 Bull Run',
    dateRange: 'Oct 2020 - Nov 2021',
    duration: '13 months',
    priceChange: 1200,
    volatility: 85,
    description: 'The massive bull run that took Bitcoin from $10K to $69K',
    tags: ['Bull Market', 'Institutional Adoption', 'High Volatility']
  },
  {
    id: '2',
    name: '2022 Bear Market',
    dateRange: 'Nov 2021 - Dec 2022',
    duration: '13 months',
    priceChange: -77,
    volatility: 92,
    description: 'The crypto winter with multiple crashes and liquidations',
    tags: ['Bear Market', 'Liquidation', 'Regulatory Pressure']
  },
  {
    id: '3',
    name: '2023 Recovery',
    dateRange: 'Jan 2023 - Dec 2023',
    duration: '12 months',
    priceChange: 155,
    volatility: 65,
    description: 'Gradual recovery with institutional interest returning',
    tags: ['Recovery', 'ETF Hopes', 'Moderate Volatility']
  },
  {
    id: '4',
    name: '2024 ETF Approval',
    dateRange: 'Jan 2024 - Mar 2024',
    duration: '3 months',
    priceChange: 45,
    volatility: 70,
    description: 'Spot ETF approvals driving institutional adoption',
    tags: ['ETF', 'Institutional', 'Regulatory Win']
  },
  {
    id: '5',
    name: '2020 COVID Crash',
    dateRange: 'Feb 2020 - Apr 2020',
    duration: '2 months',
    priceChange: -50,
    volatility: 95,
    description: 'Black Thursday and the COVID-19 market crash',
    tags: ['Crash', 'Pandemic', 'Extreme Volatility']
  }
];

interface HistoricalDataTableProps {
  onSelectPeriod: (period: HistoricalPeriod) => void;
  selectedPeriodId?: string;
}

export const HistoricalDataTable: React.FC<HistoricalDataTableProps> = ({ 
  onSelectPeriod, 
  selectedPeriodId 
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = mockHistoricalData.filter(period =>
    period.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    period.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    period.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="h-5 w-5" />
          <span>Historical Market Periods</span>
        </CardTitle>
        <CardDescription>
          Select a historical period to simulate trading strategies
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search periods..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Data Table */}
        <div className="space-y-3">
          {filteredData.map((period) => (
            <div
              key={period.id}
              className={`p-4 rounded-lg border transition-all cursor-pointer hover:bg-accent/50 hover-lift ${
                selectedPeriodId === period.id 
                  ? 'border-primary bg-accent' 
                  : 'border-border bg-card'
              }`}
              onClick={() => onSelectPeriod(period)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-foreground">{period.name}</h3>
                    <span className="text-xs text-muted-foreground">
                      {period.dateRange}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    {period.description}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-4 w-4" />
                      <span className={period.priceChange > 0 ? 'text-green-600' : 'text-red-600'}>
                        {period.priceChange > 0 ? '+' : ''}{period.priceChange}%
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4" />
                      <span>{period.volatility}% volatility</span>
                    </div>
                    <span className="text-muted-foreground">{period.duration}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {period.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Button
                  size="sm"
                  variant={selectedPeriodId === period.id ? "default" : "outline"}
                  className="ml-4"
                >
                  <Play className="h-4 w-4 mr-1" />
                  Select
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
