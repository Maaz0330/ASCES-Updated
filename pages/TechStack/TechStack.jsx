import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Search, Database, Layout, Server } from 'lucide-react';

const mockTech = [
  { id: 1, name: 'React.js', type: 'Frontend', logo: '⚛️' },
  { id: 2, name: 'Vue.js', type: 'Frontend', logo: '🟢' },
  { id: 3, name: 'Angular', type: 'Frontend', logo: '🅰️' },
  { id: 4, name: 'Node.js', type: 'Backend', logo: '🟩' },
  { id: 5, name: 'Spring Boot', type: 'Backend', logo: '🍃' },
  { id: 6, name: 'Django', type: 'Backend', logo: '🎸' },
  { id: 7, name: 'MongoDB', type: 'Database', logo: '🍃' },
  { id: 8, name: 'PostgreSQL', type: 'Database', logo: '🐘' },
  { id: 9, name: 'MySQL', type: 'Database', logo: '🐬' },
];

const TechStack = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTech = mockTech.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getIcon = (type) => {
    switch(type) {
      case 'Frontend': return <Layout className="h-5 w-5 text-blue-500" />;
      case 'Backend': return <Server className="h-5 w-5 text-green-500" />;
      case 'Database': return <Database className="h-5 w-5 text-purple-500" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Technology Stack</h2>
        <p className="text-slate-500 dark:text-slate-400">Browse available technologies for your software project.</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
        <Input
          placeholder="Search technologies..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {['Frontend', 'Backend', 'Database'].map(type => {
        const typeTech = filteredTech.filter(t => t.type === type);
        if (typeTech.length === 0) return null;

        return (
          <div key={type} className="space-y-4">
            <div className="flex items-center gap-2">
              {getIcon(type)}
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">{type}</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {typeTech.map((tech) => (
                <Card key={tech.id} className="glass dark:glass-dark hover:-translate-y-1 transition-transform">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="text-3xl">{tech.logo}</div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">{tech.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{tech.type}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TechStack;
