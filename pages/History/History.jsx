import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, Download, Printer, Filter } from 'lucide-react';

const mockHistory = [
  { id: 'EST-1001', project: 'E-commerce Platform', date: '2026-04-15', modules: 5, tech: 'MERN', time: '3 Months', cost: '$45,000', status: 'Completed' },
  { id: 'EST-1002', project: 'HR Management App', date: '2026-04-18', modules: 3, tech: 'Spring Boot + React', time: '1.5 Months', cost: '$18,500', status: 'Pending' },
  { id: 'EST-1003', project: 'CRM System', date: '2026-04-20', modules: 7, tech: 'Django + Vue', time: '5 Months', cost: '$82,000', status: 'Completed' },
  { id: 'EST-1004', project: 'Social Media App', date: '2026-04-22', modules: 4, tech: 'Node + React Native', time: '2.5 Months', cost: '$34,000', status: 'In Progress' },
  { id: 'EST-1005', project: 'Inventory System', date: '2026-05-01', modules: 6, tech: 'Laravel + Vue', time: '4 Months', cost: '$55,000', status: 'Completed' },
  { id: 'EST-1006', project: 'Patient Portal', date: '2026-05-05', modules: 8, tech: 'MERN', time: '6 Months', cost: '$95,000', status: 'Pending' },
];

const History = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHistory = mockHistory.filter(h => 
    h.project.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Estimate History</h2>
          <p className="text-slate-500 dark:text-slate-400">View, search, and export your previous estimations.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="text-slate-700 dark:text-slate-200">
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </Button>
          <Button variant="outline" className="text-slate-700 dark:text-slate-200">
            <Printer className="w-4 h-4 mr-2" /> Print Report
          </Button>
        </div>
      </div>

      <Card className="glass dark:glass-dark">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>All Estimations</CardTitle>
              <CardDescription>A detailed log of all project estimations.</CardDescription>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Search by ID or Project..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 dark:bg-slate-900/50 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-3 font-medium">Estimate ID</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Project Name</th>
                  <th className="px-4 py-3 font-medium">Tech Stack</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">Estimated Cost</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredHistory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-blue-600 dark:text-blue-400">{item.id}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{item.date}</td>
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{item.project}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{item.tech}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{item.time}</td>
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-slate-100">{item.cost}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${item.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                          item.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                          'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'}
                      `}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400">View</Button>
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

export default History;
