import React, { useState } from 'react';
import { HistoricalDataTable } from './HistoricalDataTable';
import { SimulationControls } from './SimulationControls';
import { SimulationResults } from './SimulationResults';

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

interface SimulationParams {
  initialCapital: number;
  slippage: number;
  timePeriod: string;
  strategy: string;
}

export const Sandbox: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<HistoricalPeriod | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [simulationResults, setSimulationResults] = useState<{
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
  } | null>(null);

  // Mock simulation function
  const runSimulation = async (params: SimulationParams) => {
    setIsRunning(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock results based on selected period and parameters
    const mockResults = generateMockResults(selectedPeriod, params);
    setSimulationResults(mockResults);
    setIsRunning(false);
  };

  const generateMockResults = (period: HistoricalPeriod | null, params: SimulationParams) => {
    if (!period) return null;

    // Generate time series data
    const dataPoints = 20;
    const data = [];
    const initialPrice = 45000;
    const finalPrice = initialPrice * (1 + period.priceChange / 100);
    
    for (let i = 0; i < dataPoints; i++) {
      const progress = i / (dataPoints - 1);
      const price = initialPrice + (finalPrice - initialPrice) * progress;
      const portfolioValue = params.initialCapital * (1 + (period.priceChange / 100) * progress * 0.8); // Simulate strategy performance
      
      data.push({
        time: `${i * 3}:00`,
        portfolioValue: Math.round(portfolioValue),
        bitcoinPrice: Math.round(price),
        trades: Math.floor(Math.random() * 5) + 1
      });
    }

    const totalReturn = ((data[data.length - 1].portfolioValue - params.initialCapital) / params.initialCapital) * 100;
    const totalTrades = data.reduce((sum, point) => sum + point.trades, 0);
    const winRate = 0.6 + Math.random() * 0.3; // 60-90% win rate
    const maxDrawdown = Math.random() * 15; // 0-15% max drawdown
    const sharpeRatio = 0.5 + Math.random() * 1.5; // 0.5-2.0 Sharpe ratio

    return {
      data,
      summary: {
        totalReturn,
        totalTrades,
        winRate,
        maxDrawdown,
        sharpeRatio,
        finalValue: data[data.length - 1].portfolioValue
      }
    };
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="space-y-2 animate-slide-up">
        <h1 className="text-3xl font-bold text-foreground">Market Simulation Sandbox</h1>
        <p className="text-muted-foreground">
          Test trading strategies against historical market data
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Historical Data */}
        <div className="space-y-6">
          <HistoricalDataTable
            onSelectPeriod={setSelectedPeriod}
            selectedPeriodId={selectedPeriod?.id}
          />
          
          <SimulationControls
            onRunSimulation={runSimulation}
            isRunning={isRunning}
          />
        </div>

        {/* Right Column - Results */}
        <div>
          <SimulationResults
            results={simulationResults}
            isRunning={isRunning}
          />
        </div>
      </div>

      {/* Selected Period Info */}
      {selectedPeriod && (
        <div className="mt-6 p-4 rounded-lg bg-accent/50 border border-border">
          <h3 className="font-medium text-foreground mb-2">Selected Period: {selectedPeriod.name}</h3>
          <p className="text-sm text-muted-foreground mb-2">{selectedPeriod.description}</p>
          <div className="flex flex-wrap gap-2">
            {selectedPeriod.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
