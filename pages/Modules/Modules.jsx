import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, Layers, ShoppingCart, MessageSquare, Shield, Smartphone, BarChart3, Users } from 'lucide-react';

const mockModules = [
  { id: 1, name: 'User Authentication', category: 'Security', description: 'JWT based auth system with roles.', icon: Shield },
  { id: 2, name: 'Product Catalog', category: 'E-commerce', description: 'Manage products, categories, and inventory.', icon: ShoppingCart },
  { id: 3, name: 'Payment Gateway', category: 'E-commerce', description: 'Stripe and PayPal integrations.', icon: ShoppingCart },
  { id: 4, name: 'In-app Chat', category: 'Communication', description: 'Real-time WebSocket chat system.', icon: MessageSquare },
  { id: 5, name: 'Analytics Dashboard', category: 'Analytics', description: 'Admin dashboard with Recharts.', icon: BarChart3 },
  { id: 6, name: 'User Profiles', category: 'Core', description: 'Manage user profiles and settings.', icon: Users },
  { id: 7, name: 'Push Notifications', category: 'Mobile', description: 'Firebase Cloud Messaging integration.', icon: Smartphone },
  { id: 8, name: 'Role Management', category: 'Security', description: 'RBAC system for admins.', icon: Shield },
];

const categories = ['All', 'Core', 'E-commerce', 'Communication', 'Social', 'Analytics', 'Mobile', 'Security'];

const Modules = () => {
  const [modules, setModules] = useState(mockModules);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredModules = modules.filter(m => 
    (activeCategory === 'All' || m.category === activeCategory) &&
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Module Catalog</h2>
          <p className="text-slate-500 dark:text-slate-400">Select pre-built software modules for your estimation.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search modules..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          {categories.map(cat => (
            <Button 
              key={cat}
              variant={activeCategory === cat ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className="whitespace-nowrap"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredModules.map((module) => (
          <Card key={module.id} className="glass dark:glass-dark hover:border-blue-500 transition-colors cursor-pointer group">
            <CardContent className="p-6">
              <div className="h-12 w-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <module.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{module.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 h-10 line-clamp-2">
                {module.description}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                  {module.category}
                </span>
                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-600 dark:text-blue-400">
                  View details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredModules.length === 0 && (
          <div className="col-span-full py-12 text-center">
            <Layers className="mx-auto h-12 w-12 text-slate-400 mb-4" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">No modules found</h3>
            <p className="text-slate-500 dark:text-slate-400">Try adjusting your search or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modules;
