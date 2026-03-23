import React from 'react';
import { TopBar } from '../components/TopBar';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const data = [
  { name: 'Seg', alertas: 40 },
  { name: 'Ter', alertas: 30 },
  { name: 'Qua', alertas: 20 },
  { name: 'Qui', alertas: 27 },
  { name: 'Sex', alertas: 18 },
  { name: 'Sáb', alertas: 23 },
  { name: 'Dom', alertas: 34 },
];

export function DashboardPage() {
  return (
    <div className="flex flex-col h-full bg-slate-900">
      <TopBar title="Dashboard Admin" />
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700 flex flex-col items-center justify-center">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-full mb-2">
              <AlertTriangle size={24} />
            </div>
            <p className="text-2xl font-bold text-white">1,245</p>
            <p className="text-xs text-slate-400 uppercase font-semibold">Total Alertas</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700 flex flex-col items-center justify-center">
            <div className="p-3 bg-green-500/10 text-green-400 rounded-full mb-2">
              <CheckCircle size={24} />
            </div>
            <p className="text-2xl font-bold text-white">89%</p>
            <p className="text-xs text-slate-400 uppercase font-semibold">Verificados</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700 flex flex-col items-center justify-center">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-full mb-2">
              <Users size={24} />
            </div>
            <p className="text-2xl font-bold text-white">5.4k</p>
            <p className="text-xs text-slate-400 uppercase font-semibold">Usuários Ativos</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700 flex flex-col items-center justify-center">
            <div className="p-3 bg-red-500/10 text-red-400 rounded-full mb-2">
              <XCircle size={24} />
            </div>
            <p className="text-2xl font-bold text-white">11%</p>
            <p className="text-xs text-slate-400 uppercase font-semibold">Falsos Alarmes</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700">
          <h3 className="text-sm font-semibold text-white mb-4">Tendência de Ocorrências</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #334155', color: '#f8fafc', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  cursor={{ stroke: '#334155', strokeWidth: 2 }}
                />
                <Line type="monotone" dataKey="alertas" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#1e293b' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Alerts List */}
        <div className="bg-slate-800 rounded-2xl shadow-sm border border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-700 flex justify-between items-center">
            <h3 className="text-sm font-semibold text-white">Alertas Recentes</h3>
            <button className="text-xs text-blue-400 font-medium hover:underline">Ver Todos</button>
          </div>
          <div className="divide-y divide-slate-700">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <div>
                    <p className="text-sm font-medium text-white">Roubo/Furto</p>
                    <p className="text-xs text-slate-400">Av. Paulista, 1578</p>
                  </div>
                </div>
                <span className="text-xs text-slate-500">Há 5 min</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
