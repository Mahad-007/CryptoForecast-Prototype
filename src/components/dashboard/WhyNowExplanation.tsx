import React from 'react';
import { Brain, BarChart3, Target, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface WhyNowExplanationProps {
  explanation: string;
  confidence: number;
  keyFactors: string[];
}

export const WhyNowExplanation: React.FC<WhyNowExplanationProps> = ({ 
  explanation, 
  confidence, 
  keyFactors 
}) => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Brain className="h-5 w-5" />
          <span>Why Now?</span>
        </CardTitle>
        <CardDescription>
          AI-powered market analysis and prediction rationale
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Confidence Score */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Prediction Confidence</span>
            <span className="text-lg font-bold text-primary">
              {confidence}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-2 rounded-full bg-primary transition-all duration-300"
              style={{ width: `${confidence}%` }}
            />
          </div>
        </div>

        {/* Explanation Text */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Market Analysis</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {explanation}
          </p>
        </div>

        {/* Key Factors */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Key Factors</h4>
          <div className="grid grid-cols-1 gap-2">
            {keyFactors.map((factor, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 rounded-md bg-muted/50">
                <div className="flex-shrink-0">
                  {index === 0 && <BarChart3 className="h-4 w-4 text-primary" />}
                  {index === 1 && <Target className="h-4 w-4 text-secondary-foreground" />}
                  {index === 2 && <Zap className="h-4 w-4 text-accent-foreground" />}
                </div>
                <span className="text-sm text-foreground">{factor}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SHAP/Attention Diagram Placeholder */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Model Attention</h4>
          <div className="h-32 w-full bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border">
            <div className="text-center">
              <BarChart3 className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">
                SHAP/Attention Visualization
              </p>
              <p className="text-xs text-muted-foreground">
                (Interactive diagram would appear here)
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button className="w-full text-sm text-primary hover:text-primary/80 transition-colors">
            View Detailed Analysis →
          </button>
        </div>
      </CardContent>
    </Card>
  );
};
