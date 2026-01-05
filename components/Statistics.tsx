
import React, { useMemo } from 'react';
import { Hen, EggLog } from '../types';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface StatisticsProps {
  hens: Hen[];
  logs: EggLog[];
}

const Statistics: React.FC<StatisticsProps> = ({ hens, logs }) => {
  const stats = useMemo(() => {
    const now = new Date();
    const oneWeekAgo = now.getTime() - 7 * 24 * 60 * 60 * 1000;
    const oneMonthAgo = now.getTime() - 30 * 24 * 60 * 60 * 1000;
    const oneYearAgo = now.getTime() - 365 * 24 * 60 * 60 * 1000;

    const filteredLogs = logs.filter(l => l.timestamp > oneYearAgo);
    
    // Group by day for the chart (last 7 days)
    const dayMap: Record<string, { count: number; weightSum: number; weightCount: number }> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dayMap[dateStr] = { count: 0, weightSum: 0, weightCount: 0 };
    }

    logs.forEach(log => {
      const dateStr = new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (dayMap[dateStr]) {
        dayMap[dateStr].count += 1;
        if (log.weight) {
          dayMap[dateStr].weightSum += log.weight;
          dayMap[dateStr].weightCount += 1;
        }
      }
    });

    const chartData = Object.entries(dayMap).map(([date, data]) => ({
      name: date,
      eggs: data.count,
      avgWeight: data.weightCount > 0 ? Math.round(data.weightSum / data.weightCount) : 0
    }));

    const weeklyCount = logs.filter(l => l.timestamp > oneWeekAgo).length;
    const monthlyCount = logs.filter(l => l.timestamp > oneMonthAgo).length;
    const yearlyCount = logs.filter(l => l.timestamp > oneYearAgo).length;
    
    const logsWithWeight = logs.filter(l => l.weight !== null);
    const avgWeight = logsWithWeight.length > 0 
      ? Math.round(logsWithWeight.reduce((acc, curr) => acc + (curr.weight || 0), 0) / logsWithWeight.length)
      : 0;

    return { weeklyCount, monthlyCount, yearlyCount, avgWeight, chartData };
  }, [logs]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Analytics</h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center">
          <span className="text-gray-400 text-xs font-bold uppercase">Weekly</span>
          <span className="text-3xl font-black text-orange-500">{stats.weeklyCount}</span>
          <span className="text-[10px] text-gray-300">Eggs Collected</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center">
          <span className="text-gray-400 text-xs font-bold uppercase">Monthly</span>
          <span className="text-3xl font-black text-orange-500">{stats.monthlyCount}</span>
          <span className="text-[10px] text-gray-300">Eggs Collected</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center">
          <span className="text-gray-400 text-xs font-bold uppercase">Yearly</span>
          <span className="text-3xl font-black text-orange-500">{stats.yearlyCount}</span>
          <span className="text-[10px] text-gray-300">Eggs Collected</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center">
          <span className="text-gray-400 text-xs font-bold uppercase">Avg Weight</span>
          <span className="text-3xl font-black text-green-500">{stats.avgWeight}g</span>
          <span className="text-[10px] text-gray-300">Per Egg</span>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-100">
        <h3 className="text-sm font-bold text-gray-800 mb-6 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-400" />
          Last 7 Days Production
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stats.chartData}>
              <defs>
                <linearGradient id="colorEggs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#fef3c7" />
              <XAxis dataKey="name" stroke="#d1d5db" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="eggs" 
                stroke="#f97316" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorEggs)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-orange-500 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="font-bold text-lg mb-1">Farmer's Tip</h4>
          <p className="text-sm opacity-90 leading-relaxed italic">
            "Calcium is key! Ensure your hens have plenty of crushed oyster shells for those strong, high-quality eggshells."
          </p>
        </div>
        <div className="absolute -right-4 -bottom-4 text-8xl opacity-10">🌿</div>
      </div>
    </div>
  );
};

export default Statistics;
