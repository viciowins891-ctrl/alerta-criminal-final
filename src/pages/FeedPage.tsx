import React from 'react';
import { TopBar } from '../components/TopBar';
import { MessageSquare, Heart, Share2, MoreHorizontal, AlertTriangle, ShieldCheck } from 'lucide-react';

const MOCK_POSTS = [
  {
    id: 1,
    user: { name: 'João Silva', avatar: 'https://i.pravatar.cc/150?u=joao', level: 'Guardião Ouro' },
    time: 'Há 10 min',
    type: 'Alerta',
    content: 'Movimentação estranha perto da estação de metrô. Fiquem atentos!',
    location: 'Estação Sé',
    likes: 24,
    comments: 5,
    verified: true,
  },
  {
    id: 2,
    user: { name: 'Maria Santos', avatar: 'https://i.pravatar.cc/150?u=maria', level: 'Membro Ativo' },
    time: 'Há 45 min',
    type: 'Informação',
    content: 'Polícia fazendo ronda na região da Paulista. Sensação de segurança aumentou hoje.',
    location: 'Av. Paulista',
    likes: 112,
    comments: 18,
    verified: false,
  },
  {
    id: 3,
    user: { name: 'Carlos Oliveira', avatar: 'https://i.pravatar.cc/150?u=carlos', level: 'Iniciante' },
    time: 'Há 2 horas',
    type: 'Alerta',
    content: 'Cuidado com assaltos de bicicleta na ciclovia da Faria Lima.',
    location: 'Av. Faria Lima',
    likes: 89,
    comments: 32,
    verified: true,
  }
];

export function FeedPage() {
  return (
    <div className="flex flex-col h-full bg-slate-900">
      <TopBar title="Rede Comunitária" />
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Create Post Input */}
        <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700 flex gap-3 items-center">
          <img src="https://i.pravatar.cc/150?u=me" alt="Me" className="w-10 h-10 rounded-full object-cover" />
          <input 
            type="text" 
            placeholder="Compartilhe algo com a comunidade..." 
            className="flex-1 bg-slate-900 rounded-full px-4 py-2 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Feed List */}
        {MOCK_POSTS.map(post => (
          <div key={post.id} className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700">
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
              <div className="flex gap-3">
                <img src={post.user.avatar} alt={post.user.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1">
                    {post.user.name}
                    {post.verified && <ShieldCheck size={14} className="text-blue-400" />}
                  </h4>
                  <p className="text-xs text-slate-400">{post.time} • {post.user.level}</p>
                </div>
              </div>
              <button className="text-slate-500 hover:text-slate-300">
                <MoreHorizontal size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                  post.type === 'Alerta' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
                }`}>
                  {post.type}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <AlertTriangle size={12} />
                  {post.location}
                </span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{post.content}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-700">
              <button className="flex items-center gap-1.5 text-slate-400 hover:text-red-400 transition-colors">
                <Heart size={18} />
                <span className="text-xs font-medium">{post.likes}</span>
              </button>
              <button className="flex items-center gap-1.5 text-slate-400 hover:text-blue-400 transition-colors">
                <MessageSquare size={18} />
                <span className="text-xs font-medium">{post.comments}</span>
              </button>
              <button className="flex items-center gap-1.5 text-slate-400 hover:text-green-400 transition-colors">
                <Share2 size={18} />
                <span className="text-xs font-medium">Compartilhar</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
