import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from '../components/ui';
import { BrainCircuit, Sparkles, TrendingUp, ShoppingCart, AlertOctagon, RefreshCw } from 'lucide-react';
import { MOCK_INVENTORY, MOCK_SALES_DATA } from '../constants';
import { AIPrediction } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

const AIInsights: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [predictions, setPredictions] = useState<AIPrediction[]>([]);
  const [analyzed, setAnalyzed] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setPredictions([]);
    setAnalyzed(false);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const prompt = `Analyze the following inventory and sales data for a fishing supply shop.
      Identify trends, demand forecasts, and restock needs.
      
      Inventory: ${JSON.stringify(MOCK_INVENTORY)}
      Sales Data (Last 7 days): ${JSON.stringify(MOCK_SALES_DATA)}
      
      Provide 3 distinct insights in the requested JSON format.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                type: { type: Type.STRING, enum: ['Demand', 'Restock', 'Trend'] },
                description: { type: Type.STRING },
                confidence: { type: Type.NUMBER },
                impact: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
                actionItem: { type: Type.STRING },
              },
              required: ['id', 'title', 'type', 'description', 'confidence', 'impact', 'actionItem'],
            },
          },
        },
      });

      if (response.text) {
        const data = JSON.parse(response.text) as AIPrediction[];
        setPredictions(data);
        setAnalyzed(true);
      }
    } catch (error) {
      console.error("Failed to generate insights:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
            <BrainCircuit className="h-8 w-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-white">CatchPredict AI</h1>
        </div>
        <p className="text-slate-400">
          AI-driven demand forecasting and smart restock suggestions based on sales velocity and seasonal data.
        </p>
      </div>

      {/* Control Panel */}
      <Card className="bg-gradient-to-r from-slate-900 to-slate-800 border-orange-500/20">
        <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                        <Sparkles className="text-yellow-400 h-4 w-4" />
                        Generate New Insights
                    </h3>
                    <p className="text-sm text-slate-400">
                        Analyze recent sales data, weather forecasts, and historical fishing trends.
                    </p>
                </div>
                <Button 
                    onClick={handleAnalyze} 
                    disabled={loading}
                    className="w-full md:w-auto min-w-[180px] h-12 text-base"
                >
                    {loading ? (
                        <div className="flex items-center gap-2">
                            <RefreshCw className="animate-spin h-4 w-4" />
                            Analyzing Data...
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <BrainCircuit className="h-4 w-4" />
                            Run Analysis
                        </div>
                    )}
                </Button>
            </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      <div className="space-y-4">
        {loading && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 animate-pulse">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-48 rounded-xl bg-slate-800/50 border border-slate-700/50"></div>
                ))}
            </div>
        )}

        {analyzed && !loading && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 fade-in">
                {predictions.map((pred) => (
                    <Card key={pred.id} className="border-t-4 border-t-orange-500 hover:shadow-lg hover:shadow-orange-500/10 transition-all">
                        <CardHeader>
                            <div className="flex justify-between items-start mb-2">
                                <Badge variant={
                                    pred.type === 'Demand' ? 'success' : 
                                    pred.type === 'Restock' ? 'warning' : 'default'
                                }>
                                    {pred.type}
                                </Badge>
                                <span className="text-xs font-mono text-slate-500">
                                    {pred.confidence}% Confidence
                                </span>
                            </div>
                            <CardTitle className="text-lg text-slate-100 flex items-center gap-2">
                                {pred.type === 'Demand' && <TrendingUp className="h-5 w-5 text-green-400" />}
                                {pred.type === 'Restock' && <ShoppingCart className="h-5 w-5 text-orange-400" />}
                                {pred.type === 'Trend' && <AlertOctagon className="h-5 w-5 text-blue-400" />}
                                {pred.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-slate-400 text-sm leading-relaxed">
                                {pred.description}
                            </p>
                            <div className="pt-4 border-t border-slate-700/50">
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                                    Suggested Action
                                </p>
                                <p className="text-sm text-slate-200 font-medium bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                                    {pred.actionItem}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        )}

        {!analyzed && !loading && (
             <div className="text-center py-20 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/30">
                <BrainCircuit className="h-12 w-12 text-slate-700 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-slate-500">Ready to Analyze</h3>
                <p className="text-slate-600 max-w-md mx-auto mt-2">
                    Click "Run Analysis" to let the AI crunch the numbers on your latest inventory and local fishing reports.
                </p>
             </div>
        )}
      </div>
    </div>
  );
};

export default AIInsights;