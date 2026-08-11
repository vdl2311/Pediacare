import React, { useState } from 'react';
import { AgeGroup, AgeGroupInfo, PatientUser, PostCareGuidance } from '../types';
import { AGE_GROUPS, INITIAL_GUIDANCE_LIST } from '../data/mockData';
import { 
  BookOpen, 
  AlertTriangle, 
  CheckCircle, 
  Smile, 
  Baby, 
  Sparkles, 
  Heart, 
  Search, 
  Filter, 
  Info,
  Apple,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';

interface PostCareGuidanceViewProps {
  patient: PatientUser;
}

export const PostCareGuidanceView: React.FC<PostCareGuidanceViewProps> = ({ patient }) => {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<AgeGroup>(patient.ageGroup);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentAgeInfo = AGE_GROUPS.find(g => g.id === selectedAgeGroup) || AGE_GROUPS[0];

  const categories = [
    { id: 'all', label: 'Todas as Categorias' },
    { id: 'fever', label: 'Febre & Sintomas' },
    { id: 'respiratory', label: 'Problemas Respiratórios' },
    { id: 'gastrointestinal', label: 'Vômito & Diarreia' },
    { id: 'medication_care', label: 'Remédios & Vacinas' },
    { id: 'general_post_op', label: 'Ferimentos & Lesões' },
    { id: 'nutrition', label: 'Alimentação & Hidratação' },
  ];

  const filteredGuides = INITIAL_GUIDANCE_LIST.filter(guide => {
    const matchesAge = guide.targetAgeGroup === selectedAgeGroup;
    const matchesCategory = selectedCategory === 'all' || guide.category === selectedCategory;
    const matchesSearch = 
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.keyInstructions.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesAge && matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">Orientações Pós-Conduta Adaptadas</h1>
              <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-indigo-200">
                Divisão por Faixa Etária
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Guia prático de cuidados em casa com linguagem ajustada para cada fase do desenvolvimento infantil.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 text-xs">
            <span className="text-slate-500 font-medium px-2">Idade do Paciente:</span>
            <span className={`px-2.5 py-1 rounded-lg font-bold border ${currentAgeInfo.bgLight}`}>
              {patient.fullName.split(' ')[0]} ({currentAgeInfo.label} - {currentAgeInfo.ageRange})
            </span>
          </div>
        </div>
      </div>

      {/* Age Group Switcher Tabs */}
      <div>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Selecione a Faixa Etária para Visualizar as Orientações:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {AGE_GROUPS.map(ag => {
            const isSelected = selectedAgeGroup === ag.id;
            const isPatientAge = patient.ageGroup === ag.id;
            return (
              <button
                key={ag.id}
                onClick={() => setSelectedAgeGroup(ag.id)}
                className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between relative overflow-hidden ${
                  isSelected
                    ? 'bg-white border-teal-600 shadow-md ring-2 ring-teal-500/20'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${ag.bgLight}`}>
                      {ag.ageRange}
                    </span>
                    {isPatientAge && (
                      <span className="text-[10px] bg-teal-600 text-white font-bold px-1.5 py-0.2 rounded">
                        Faixa Atual
                      </span>
                    )}
                  </div>
                  <h3 className={`font-bold text-sm ${isSelected ? 'text-teal-900' : 'text-slate-800'}`}>
                    {ag.label}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                    {ag.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className={isSelected ? 'text-teal-700 font-bold' : 'text-slate-400'}>
                    {isSelected ? 'Faixa Selecionada ✓' : 'Ver Orientações'}
                  </span>
                  <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-teal-600' : 'text-slate-300'}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar orientações (ex: febre, inalação, soro, vômito)..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white outline-none font-medium text-slate-700"
          >
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Guidance Cards Grid */}
      {filteredGuides.length > 0 ? (
        <div className="space-y-6">
          {filteredGuides.map(guide => (
            <div
              key={guide.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
            >
              {/* Card Title Banner */}
              <div className="bg-slate-900 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${currentAgeInfo.bgLight} inline-block mb-1`}>
                    {currentAgeInfo.label} ({currentAgeInfo.ageRange})
                  </span>
                  <h3 className="text-base font-bold text-white">{guide.title}</h3>
                  <p className="text-xs text-slate-300 mt-0.5">{guide.summary}</p>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0">
                  Atualizado em {guide.updatedAt}
                </span>
              </div>

              <div className="p-5 space-y-5">
                {/* Warning Signs Box - CRUCIAL */}
                {guide.warningSigns && guide.warningSigns.length > 0 && (
                  <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-rose-800 font-bold text-xs uppercase tracking-wider">
                      <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>Sinais de Alerta para Retorno Imediato ao Hospital</span>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-rose-950 font-medium">
                      {guide.warningSigns.map((ws, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 bg-white/80 p-2 rounded-lg border border-rose-200/80">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                          <span>{ws}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Key Step-by-Step Instructions */}
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-teal-600" />
                    Passo a Passo de Cuidados para os Pais / Responsáveis:
                  </h4>
                  <ul className="space-y-2">
                    {guide.keyInstructions.map((inst, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                        <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{inst}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Kid-Friendly Ludic Message */}
                {guide.kidFriendlyMessage && (
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-2xl border border-amber-200 text-amber-950 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-200 text-amber-800 flex items-center justify-center shrink-0">
                      <Smile className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-xs font-bold text-amber-900 block mb-0.5">
                        Mensagem Carinhosa para a Criança:
                      </strong>
                      <p className="text-xs italic text-amber-900">"{guide.kidFriendlyMessage}"</p>
                    </div>
                  </div>
                )}

                {/* Diet recommendations if present */}
                {guide.recommendedDiet && guide.recommendedDiet.length > 0 && (
                  <div>
                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Apple className="w-4 h-4 text-emerald-600" />
                      Alimentação & Hidratação Sugerida:
                    </h5>
                    <div className="flex gap-2 flex-wrap text-xs">
                      {guide.recommendedDiet.map((item, idx) => (
                        <span key={idx} className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-lg font-medium">
                          • {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="font-bold text-slate-800">Nenhuma orientação encontrada para essa busca ou categoria</h3>
          <p className="text-xs text-slate-500 mt-1">
            Tente selecionar "Todas as Categorias" ou mudar a faixa etária acima.
          </p>
        </div>
      )}
    </div>
  );
};
