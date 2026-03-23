import React, { useState } from 'react';
import { TopBar } from '../components/TopBar';
import { MapPin, Camera, Video, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const INCIDENT_TYPES = [
  { id: 'roubo', label: 'Roubo/Furto', icon: <AlertCircle size={20} />, color: 'bg-red-500/10 text-red-500 border-red-500/20' },
  { id: 'suspeito', label: 'Atividade Suspeita', icon: <AlertCircle size={20} />, color: 'bg-orange-500/10 text-orange-500 border-orange-500/20' },
  { id: 'vandalismo', label: 'Vandalismo', icon: <AlertCircle size={20} />, color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' },
  { id: 'outro', label: 'Outro', icon: <AlertCircle size={20} />, color: 'bg-slate-700 text-slate-300 border-slate-600' },
];

export function ReportPage() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-900 p-6">
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle2 size={40} className="text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2 text-center">Ocorrência Reportada!</h2>
        <p className="text-slate-400 text-center mb-8">Obrigado por contribuir com a segurança da comunidade.</p>
        <button 
          onClick={() => navigate('/')}
          className="w-full bg-blue-600 text-white font-semibold py-4 rounded-xl hover:bg-blue-700 transition-colors"
        >
          Voltar ao Mapa
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-900">
      <TopBar title="Reportar Ocorrência" />
      
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {/* Location Selection */}
        <div className="bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-700">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <MapPin size={18} className="text-blue-400" />
            Localização
          </h3>
          <div className="h-32 bg-slate-900 rounded-xl relative overflow-hidden mb-3">
            {/* Map Placeholder */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-50" 
              style={{ backgroundImage: `url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/-46.6333,-23.5505,14/400x200?access_token=${import.meta.env.VITE_MAPBOX_TOKEN || ''}')` }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
            </div>
          </div>
          <p className="text-sm text-slate-300 truncate">Av. Paulista, 1578 - Bela Vista, São Paulo - SP</p>
          <button type="button" className="text-blue-400 text-sm font-medium mt-2 hover:underline">
            Alterar Local
          </button>
        </div>

        {/* Incident Type */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Tipo de Ocorrência</h3>
          <div className="grid grid-cols-2 gap-3">
            {INCIDENT_TYPES.map(type => (
              <button
                key={type.id}
                type="button"
                onClick={() => setSelectedType(type.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  selectedType === type.id 
                    ? 'border-blue-500 bg-blue-900/20' 
                    : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className={`p-3 rounded-full mb-2 ${type.color}`}>
                  {type.icon}
                </div>
                <span className="text-sm font-medium text-slate-300">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Descrição (Opcional)</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Forneça mais detalhes sobre o que aconteceu..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-28"
          />
        </div>

        {/* Attachments */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Anexos (Opcional)</h3>
          <div className="flex gap-3">
            <button type="button" className="flex-1 bg-slate-800 border border-dashed border-slate-600 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-slate-700 transition-colors text-slate-400">
              <Camera size={24} />
              <span className="text-xs font-medium">Foto</span>
            </button>
            <button type="button" className="flex-1 bg-slate-800 border border-dashed border-slate-600 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-slate-700 transition-colors text-slate-400">
              <Video size={24} />
              <span className="text-xs font-medium">Vídeo</span>
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-auto pt-6">
          <button
            type="submit"
            disabled={!selectedType || isSubmitting}
            className={`w-full py-4 rounded-xl font-semibold text-white transition-all ${
              !selectedType || isSubmitting
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-500/30'
            }`}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Alerta'}
          </button>
        </div>
      </form>
    </div>
  );
}
