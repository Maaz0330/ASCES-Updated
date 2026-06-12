import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { BrainCircuit, Activity, Zap } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';

const mockMetrics = [
  { subject: 'Accuracy', A: 92, fullMark: 100 },
  { subject: 'Precision', A: 88, fullMark: 100 },
  { subject: 'Recall', A: 85, fullMark: 100 },
  { subject: 'F1 Score', A: 86, fullMark: 100 },
  { subject: 'Data Quality', A: 95, fullMark: 100 },
];

const MLPrediction = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 flex items-center justify-center">
          <BrainCircuit className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">ML Prediction Engine</h2>
          <p className="text-slate-500 dark:text-slate-400">AI-powered estimations using historical project data.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="glass dark:glass-dark border-indigo-100 dark:border-indigo-900/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-indigo-500" /> Quick Predict
            </CardTitle>
            <CardDescription>Enter project parameters to get an instant AI prediction.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Project Complexity (1-10)</label>
              <Input type="number" min="1" max="10" placeholder="e.g., 7" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Total Modules</label>
              <Input type="number" placeholder="e.g., 12" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Developer Experience Level</label>
              <select className="w-full h-10 rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <option>Junior</option>
                <option>Intermediate</option>
                <option>Senior</option>
                <option>Mixed</option>
              </select>
            </div>
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white mt-4">
              Generate AI Prediction
            </Button>
            
            <div className="mt-6 p-4 rounded-lg bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-800/30 text-center">
              <p className="text-sm text-indigo-600 dark:text-indigo-400 mb-1">Predicted Effort</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">-- hrs</p>
              <p className="text-xs text-slate-500 mt-2">Confidence Score: --%</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass dark:glass-dark">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-emerald-500" /> Model Health Metrics
            </CardTitle>
            <CardDescription>Current performance metrics of the estimation ML model.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={mockMetrics}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 12}} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar name="Model A" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                <p className="text-xs text-slate-500">RMSE</p>
                <p className="font-bold text-slate-900 dark:text-white">14.2</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                <p className="text-xs text-slate-500">MAE</p>
                <p className="font-bold text-slate-900 dark:text-white">9.8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MLPrediction;
