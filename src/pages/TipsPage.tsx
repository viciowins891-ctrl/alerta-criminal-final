import React from 'react';
import { TopBar } from '../components/TopBar';
import { Shield, Lightbulb, Lock, EyeOff } from 'lucide-react';

export function TipsPage() {
  return (
    <div className="flex flex-col h-full bg-slate-900">
      <TopBar title="Dicas Premium (IA)" />
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl shadow-lg text-white mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <Shield size={24} className="text-white" />
            </div>
            <h2 className="text-xl font-bold">Análise Inteligente</h2>
          </div>
          <p className="text-blue-100 text-sm leading-relaxed">
            Baseado no seu histórico de rotas e alertas da comunidade, nossa IA preparou recomendações personalizadas para sua segurança.
          </p>
        </div>

        <div className="space-y-4">
          <TipCard 
            icon={<Lightbulb className="text-yellow-500" />}
            title="Horário de Risco"
            desc="Evite a região da Praça da Sé entre 22h e 04h. Houve um aumento de 15% em relatos de furtos neste horário na última semana."
          />
          <TipCard 
            icon={<EyeOff className="text-purple-500" />}
            title="Atenção Redobrada"
            desc="Ao usar o celular na Av. Paulista, prefira entrar em estabelecimentos comerciais. Gangues de bicicleta estão ativas na ciclovia."
          />
          <TipCard 
            icon={<Lock className="text-green-500" />}
            title="Rota Alternativa"
            desc="Para o seu trajeto diário ao trabalho, a Rua Augusta está mais segura que a Consolação devido ao novo policiamento."
          />
        </div>
      </div>
    </div>
  );
}

function TipCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-700 flex gap-4 items-start">
      <div className="p-3 bg-slate-900 rounded-xl shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-bold text-white mb-1">{title}</h3>
        <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
