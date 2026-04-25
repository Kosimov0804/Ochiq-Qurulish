import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, MapPin, Activity } from 'lucide-react';

const MOCK_STATS_DATA = [
  { name: 'Tashkent', projects: 120, reports: 450 },
  { name: 'Samarkand', projects: 85, reports: 310 },
  { name: 'Bukhara', projects: 45, reports: 120 },
  { name: 'Fergana', projects: 95, reports: 400 },
  { name: 'Namangan', projects: 60, reports: 180 },
];

const MOCK_PIE_DATA = [
  { name: 'On Track', value: 340, color: '#10b981' },
  { name: 'Delayed', value: 85, color: '#f59e0b' },
  { name: 'Problematic', value: 25, color: '#ef4444' },
];

export default function StatisticsView() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12 overflow-y-auto h-full">
      <header>
        <h2 className="text-4xl font-black text-[#EDEDED] tracking-tighter">System Analytics</h2>
        <p className="text-[#555] font-bold uppercase tracking-widest text-[10px] mt-2">Real-time resource allocation and engagement metrics</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Investment', value: '$842.0M', icon: TrendingUp, color: 'text-[#00FF88]', bg: 'bg-[#00FF88]/10', border: 'border-[#00FF88]/20' },
          { label: 'Active Citizens', value: '1,250', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
          { label: 'Verified Proofs', value: '42.9k', icon: Activity, color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
          { label: 'Coverage', value: '98.2%', icon: MapPin, color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
        ].map((stat, i) => (
          <div key={i} className={`p-6 bg-[#080808] rounded-2xl border ${stat.border} shadow-2xl`}>
            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-6`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-[#EDEDED] tracking-tighter">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        <div className="lg:col-span-2 bg-[#080808] p-8 rounded-3xl border border-[#1A1A1A] shadow-sm">
            <h3 className="text-[10px] font-bold text-[#555] uppercase tracking-[0.2em] mb-12">Regional Verification Density</h3>
            <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_STATS_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1A1A1A" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#444' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#444' }} />
                        <Tooltip 
                            cursor={{ fill: '#111' }}
                            contentStyle={{ backgroundColor: '#080808', borderRadius: '12px', border: '1px solid #1A1A1A', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' }}
                            itemStyle={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}
                        />
                        <Bar dataKey="projects" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={16} />
                        <Bar dataKey="reports" fill="#00FF88" radius={[4, 4, 0, 0]} barSize={16} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="bg-[#080808] p-8 rounded-3xl border border-[#1A1A1A] shadow-sm">
            <h3 className="text-[10px] font-bold text-[#555] uppercase tracking-[0.2em] mb-12">System Integrity Status</h3>
            <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={MOCK_PIE_DATA}
                            innerRadius={70}
                            outerRadius={100}
                            paddingAngle={8}
                            dataKey="value"
                            stroke="none"
                        >
                            {MOCK_PIE_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#080808', border: '1px solid #1A1A1A', color: 'white' }} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="space-y-4 mt-8">
                {MOCK_PIE_DATA.map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <span className="text-[10px] font-bold text-[#888] uppercase tracking-widest">{item.name}</span>
                        </div>
                        <span className="text-xs font-bold text-[#EDEDED]">{item.value}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
