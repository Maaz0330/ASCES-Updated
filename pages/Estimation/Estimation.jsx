import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, ChevronLeft, Calculator } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';

const STEPS = [
  { id: 'modules', title: 'Select Modules' },
  { id: 'tech', title: 'Tech Stack' },
  { id: 'team', title: 'Team & Rates' },
  { id: 'summary', title: 'Summary' },
];

const Estimation = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    modules: [],
    techStack: [],
    teamSize: 3,
    hourlyRate: 50,
  });

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep((p) => p + 1);
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep((p) => p - 1);
  };

  const renderStepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 -mt-px w-full h-0.5 bg-slate-200 dark:bg-slate-800 -z-10" />
        {STEPS.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div key={step.id} className="flex flex-col items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 bg-white dark:bg-slate-950 transition-colors
                  ${isActive ? 'border-blue-600 text-blue-600 dark:border-blue-500 dark:text-blue-500' : 
                    isCompleted ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500' : 
                    'border-slate-300 text-slate-500 dark:border-slate-700 dark:text-slate-500'}`}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <span>{index + 1}</span>}
              </div>
              <span className={`mt-2 text-xs font-medium hidden sm:block
                ${isActive ? 'text-blue-600 dark:text-blue-500' : 'text-slate-500 dark:text-slate-400'}`}
              >
                {step.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Choose Project Modules</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Select the modules you want to include in your project.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Authentication', 'E-commerce', 'Payment Gateway', 'Chat System'].map((mod) => (
                <Card 
                  key={mod} 
                  className={`cursor-pointer transition-colors ${formData.modules.includes(mod) ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:border-slate-300 dark:hover:border-slate-700'}`}
                  onClick={() => {
                    setFormData(prev => ({
                      ...prev,
                      modules: prev.modules.includes(mod) ? prev.modules.filter(m => m !== mod) : [...prev.modules, mod]
                    }));
                  }}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <span className="font-medium text-slate-900 dark:text-slate-100">{mod}</span>
                    {formData.modules.includes(mod) && <Check className="w-5 h-5 text-blue-600 dark:text-blue-500" />}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Select Technology Stack</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['React.js', 'Node.js', 'PostgreSQL'].map((tech) => (
                <Card 
                  key={tech} 
                  className={`cursor-pointer transition-colors ${formData.techStack.includes(tech) ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:border-slate-300 dark:hover:border-slate-700'}`}
                  onClick={() => {
                    setFormData(prev => ({
                      ...prev,
                      techStack: prev.techStack.includes(tech) ? prev.techStack.filter(t => t !== tech) : [...prev.techStack, tech]
                    }));
                  }}
                >
                  <CardContent className="p-4 text-center">
                    <span className="font-medium text-slate-900 dark:text-slate-100">{tech}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Team & Rate Configuration</h3>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Team Size (Developers)</label>
                <div className="flex items-center gap-4 mt-2">
                  <input 
                    type="range" 
                    min="1" max="20" 
                    value={formData.teamSize}
                    onChange={(e) => setFormData({...formData, teamSize: parseInt(e.target.value)})}
                    className="w-full accent-blue-600"
                  />
                  <span className="w-12 text-center font-medium text-slate-900 dark:text-white">{formData.teamSize}</span>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Average Hourly Rate ($)</label>
                <Input 
                  type="number" 
                  value={formData.hourlyRate}
                  onChange={(e) => setFormData({...formData, hourlyRate: parseInt(e.target.value) || 0})}
                  className="mt-2"
                />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-500 mb-4">
                <Calculator className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Estimation Complete</h3>
              <p className="text-slate-500 dark:text-slate-400">Here is the summary of your project estimation.</p>
            </div>
            
            <div className="grid sm:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
                <CardContent className="p-6">
                  <p className="text-blue-100 text-sm">Estimated Cost</p>
                  <p className="text-3xl font-bold mt-2">$24,500</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-0">
                <CardContent className="p-6">
                  <p className="text-indigo-100 text-sm">Estimated Time</p>
                  <p className="text-3xl font-bold mt-2">3.5 Months</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
                <CardContent className="p-6">
                  <p className="text-purple-100 text-sm">Total Hours</p>
                  <p className="text-3xl font-bold mt-2">490 hrs</p>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Create Estimate</h2>
        <p className="text-slate-500 dark:text-slate-400">Follow the steps to generate a software cost estimation.</p>
      </div>

      <Card className="glass dark:glass-dark">
        <CardContent className="p-6 sm:p-10">
          {renderStepIndicator()}
          
          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
            <Button 
              variant="outline" 
              onClick={handlePrev} 
              disabled={currentStep === 0}
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Back
            </Button>
            
            {currentStep < STEPS.length - 1 ? (
              <Button onClick={handleNext}>
                Next Step <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Save Estimate
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Estimation;
