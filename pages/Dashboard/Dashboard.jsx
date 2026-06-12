import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';
import { Layers, CheckCircle2, Clock, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';

const data = [
  { name: 'Jan', estimates: 4, cost: 24000 },
  { name: 'Feb', estimates: 7, cost: 42000 },
  { name: 'Mar', estimates: 5, cost: 38000 },
  { name: 'Apr', estimates: 9, cost: 65000 },
  { name: 'May', estimates: 12, cost: 89000 },
  { name: 'Jun', estimates: 8, cost: 56000 },
];

const mockRecent = [
  { id: 'EST-1001', project: 'E-commerce Platform', modules: 5, time: '3 Months', cost: '$45,000', status: 'Completed' },
  { id: 'EST-1002', project: 'HR Management App', modules: 3, time: '1.5 Months', cost: '$18,500', status: 'Pending' },
  { id: 'EST-1003', project: 'CRM System', modules: 7, time: '5 Months', cost: '$82,000', status: 'Completed' },
  { id: 'EST-1004', project: 'Social Media App', modules: 4, time: '2.5 Months', cost: '$34,000', status: 'In Progress' },
];

const StatCard = ({ title, value, icon: Icon, trend }) => (
  <Card className="glass-panel !bg-transparent border-none">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-slate-500 dark:text-slate-400" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className={`text-xs ${trend.startsWith('+') ? 'text-green-500' : 'text-slate-500 dark:text-slate-400'}`}>
        {trend} from last month
      </p>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard Overview</h2>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Estimates" value="128" icon={Layers} trend="+12%" />
        <StatCard title="Total Budget Estimated" value="$1.2M" icon={DollarSign} trend="+24%" />
        <StatCard title="Avg. Development Time" value="4.2 Mos" icon={Clock} trend="-1.5%" />
        <StatCard title="Accuracy Score" value="94.5%" icon={CheckCircle2} trend="+0.5%" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4 glass-panel !bg-transparent border-none">
          <CardHeader>
            <CardTitle>Estimation Value Analytics</CardTitle>
            <CardDescription>Total estimated cost over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', background: 'var(--glass-bg)', backdropFilter: 'blur(8px)' }}
                  formatter={(value) => [`$${value}`, 'Estimated Cost']}
                />
                <Area type="monotone" dataKey="cost" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorCost)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-3 glass-panel !bg-transparent border-none">
          <CardHeader>
            <CardTitle>Estimations Volume</CardTitle>
            <CardDescription>Number of estimates performed</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9', opacity: 0.1}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', background: 'var(--glass-bg)', backdropFilter: 'blur(8px)' }}
                />
                <Bar dataKey="estimates" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel !bg-transparent border-none">
        <CardHeader>
          <CardTitle>Recent Estimations</CardTitle>
          <CardDescription>Your recently performed project cost estimations.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-black/5 dark:bg-white/5 border-b border-slate-200/50 dark:border-slate-700/50">
                <tr>
                  <th className="px-4 py-3 font-medium">Estimate ID</th>
                  <th className="px-4 py-3 font-medium">Project Name</th>
                  <th className="px-4 py-3 font-medium">Modules</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">Estimated Cost</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
                {mockRecent.map((item) => (
                  <tr key={item.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{item.id}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{item.project}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{item.modules}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{item.time}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300 font-medium">{item.cost}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                        ${item.status === 'Completed' ? 'bg-green-100/80 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 
                          item.status === 'Pending' ? 'bg-yellow-100/80 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400' : 
                          'bg-blue-100/80 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400'}
                      `}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;