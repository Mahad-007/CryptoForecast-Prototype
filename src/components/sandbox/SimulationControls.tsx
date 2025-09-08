import React, { useState } from 'react';
import { Play, Settings, DollarSign, Percent, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface SimulationControlsProps {
  onRunSimulation: (params: SimulationParams) => void;
  isRunning: boolean;
}

interface SimulationParams {
  initialCapital: number;
  slippage: number;
  timePeriod: string;
  strategy: string;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({ 
  onRunSimulation, 
  isRunning 
}) => {
  const [params, setParams] = useState<SimulationParams>({
    initialCapital: 10000,
    slippage: 0.1,
    timePeriod: '1h',
    strategy: 'momentum'
  });

  const handleRunSimulation = () => {
    onRunSimulation(params);
  };

  const handleParamChange = (key: keyof SimulationParams, value: string | number) => {
    setParams(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Settings className="h-5 w-5" />
          <span>Simulation Parameters</span>
        </CardTitle>
        <CardDescription>
          Configure your trading simulation parameters
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Initial Capital */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center space-x-2">
            <DollarSign className="h-4 w-4" />
            <span>Initial Capital</span>
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              value={params.initialCapital}
              onChange={(e) => handleParamChange('initialCapital', Number(e.target.value))}
              className="flex-1 px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              min="1000"
              max="1000000"
              step="1000"
            />
            <span className="text-sm text-muted-foreground">USD</span>
          </div>
        </div>

        {/* Slippage */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center space-x-2">
            <Percent className="h-4 w-4" />
            <span>Slippage</span>
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              value={params.slippage}
              onChange={(e) => handleParamChange('slippage', Number(e.target.value))}
              className="flex-1 px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              min="0"
              max="5"
              step="0.1"
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Trading cost simulation (0.1% = realistic, 1% = high cost)
          </p>
        </div>

        {/* Time Period */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>Simulation Duration</span>
          </label>
          <select
            value={params.timePeriod}
            onChange={(e) => handleParamChange('timePeriod', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="15m">15 minutes</option>
            <option value="1h">1 hour</option>
            <option value="4h">4 hours</option>
            <option value="1d">1 day</option>
            <option value="1w">1 week</option>
            <option value="1m">1 month</option>
          </select>
        </div>

        {/* Strategy */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Trading Strategy</label>
          <select
            value={params.strategy}
            onChange={(e) => handleParamChange('strategy', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="momentum">Momentum Trading</option>
            <option value="mean_reversion">Mean Reversion</option>
            <option value="breakout">Breakout Strategy</option>
            <option value="scalping">Scalping</option>
            <option value="swing">Swing Trading</option>
            <option value="hodl">Buy & Hold</option>
          </select>
          <p className="text-xs text-muted-foreground">
            {params.strategy === 'momentum' && 'Follow price trends and momentum signals'}
            {params.strategy === 'mean_reversion' && 'Trade against extreme price movements'}
            {params.strategy === 'breakout' && 'Trade on price breakouts from key levels'}
            {params.strategy === 'scalping' && 'Quick trades for small profits'}
            {params.strategy === 'swing' && 'Hold positions for days to weeks'}
            {params.strategy === 'hodl' && 'Buy and hold without selling'}
          </p>
        </div>

        {/* Run Button */}
        <div className="pt-4">
          <Button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="w-full"
            size="lg"
          >
            {isRunning ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Running Simulation...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Run Simulation
              </>
            )}
          </Button>
        </div>

        {/* Quick Presets */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Quick Presets</label>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setParams(prev => ({ ...prev, initialCapital: 10000, slippage: 0.1, timePeriod: '1h' }))}
            >
              Conservative
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setParams(prev => ({ ...prev, initialCapital: 50000, slippage: 0.5, timePeriod: '4h' }))}
            >
              Aggressive
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
