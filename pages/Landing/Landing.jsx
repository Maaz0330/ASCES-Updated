import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Cpu, Clock } from 'lucide-react';
import { Button } from '../../components/ui/Button';

const Landing = () => {
  const features = [
    {
      title: 'AI-Powered Estimation',
      description: 'Leverage machine learning to predict project costs and timelines with high accuracy.',
      icon: Cpu,
    },
    {
      title: 'Comprehensive Analytics',
      description: 'Detailed breakdowns of module costs, technology impact, and resource requirements.',
      icon: Calculator,
    },
    {
      title: 'Time Management',
      description: 'Optimize project schedules based on historical data and team capacity.',
      icon: Clock,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 bg-transparent">
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-blue-200/30 bg-blue-50/20 px-3 py-1 text-sm font-medium text-blue-600 mb-8 dark:border-blue-900/40 dark:bg-blue-950/40 dark:text-blue-400 backdrop-blur-md"
          >
            <span>Final Year Project 2026</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl"
          >
            Automated Software Cost <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Estimation System
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400"
          >
            AI-Powered Software Cost, Time & Resource Estimation Platform. Get accurate predictions for your next big project based on module selection and technology stack.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex items-center gap-4 flex-col sm:flex-row"
          >
            <Link to="/register">
              <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-blue-500/20">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-white/40 dark:bg-slate-900/40 backdrop-blur-md">
                Explore Dashboard
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 border-t border-slate-200/20 bg-white/30 py-12 dark:border-slate-800/30 dark:bg-slate-950/30 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Powerful Features for Accurate Estimates
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Everything you need to plan your software development lifecycle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col items-center p-8 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/20 dark:border-slate-800/40 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 mb-6">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-center">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
