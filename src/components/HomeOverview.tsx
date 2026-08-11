import React from 'react';
import { MainTab, PatientUser } from '../types';
import { AGE_GROUPS } from '../data/mockData';
import { 
  Heart, 
  FileText, 
  Pill, 
  BookOpen, 
  MessageSquareHeart, 
  Calendar, 
  Activity, 
  ShieldCheck, 
  User, 
  Phone, 
  AlertTriangle,
  ChevronRight,
  Sparkles,
  Award,
  Clock,
  Syringe
} from 'lucide-react';

interface HomeOverviewProps {
  patient: PatientUser;
  onNavigateTab: (tab: MainTab) => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({ patient, onNavigateTab }) => {
  const ageGroupInfo = AGE_GROUPS.find(g => g.id === patient.ageGroup) || AGE_GROUPS[0];
  const activePrescriptions = patient.prescriptions.filter(p => p.status === 'active');
  const latestConsultation = patient.medicalRecord.consultations[0];
  const latestGrowth = patient.medicalRecord.growthHistory[patient.medicalRecord.growthHistory.length - 1];
  const pendingVaccines = patient.medicalRecord.vaccinations.filter(v => v.status === 'pending');

  // Calculate age string
  const birthYear = new Date(patient.dateOfBirth).getFullYear();
  const currentYear = 2026;
  const ageInYears = currentYear - birthYear;

  return (
    <div className="space-y-6">
      {/* Welcome & Patient Header Banner */}
      <div className="bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 rounded-2xl p-4 sm:p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div className="flex items-start md:items-center gap-3 sm:gap-4">
            <div className="relative shrink-0">
              {patient.avatarUrl ? (
                <img
                  src={patient.avatarUrl}
                  alt={patient.fullName}
                  className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-teal-300/40 shadow-inner"
                />
              ) : (
                <div className="w-14 h-14 sm:w-20 sm:h-20 bg-teal-500/30 rounded-2xl flex items-center justify-center border border-teal-300/30 text-teal-200">
                  <User className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
              )}
              <span className={`absolute -bottom-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full font-bold shadow-xs border ${ageGroupInfo.bgLight}`}>
                {ageGroupInfo.label}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-2xl font-bold tracking-tight truncate">{patient.fullName}</h1>
                <span className="text-[11px] sm:text-xs bg-white/10 text-teal-200 px-2 py-0.5 rounded-md font-mono border border-white/10 shrink-0">
                  {patient.prontuarioCode}
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-teal-100/90">
                <span><strong>Idade:</strong> {ageInYears} {ageInYears === 1 ? 'ano' : 'anos'} ({patient.dateOfBirth})</span>
                <span className="hidden sm:inline">•</span>
                <span><strong>Resp:</strong> {patient.responsibleName} ({patient.responsibleRelationship})</span>
                <span className="hidden sm:inline">•</span>
                <span><strong>Tipo Sang.:</strong> {patient.medicalRecord.bloodType}</span>
              </div>

              {/* Allergies Warning */}
              {patient.medicalRecord.knownAllergies.length > 0 && (
                <div className="mt-2.5 flex items-center gap-1.5 bg-rose-500/20 text-rose-200 px-2.5 py-1 rounded-lg text-xs border border-rose-500/30 w-fit">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-300 shrink-0" />
                  <span className="text-[11px] sm:text-xs"><strong>Alergias:</strong> {patient.medicalRecord.knownAllergies.join(', ')}</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3.5 sm:p-4 rounded-xl border border-white/15 w-full md:w-auto min-w-0 md:min-w-[220px]">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-teal-200 block mb-0.5">Pediatra Responsável</span>
            <p className="font-bold text-sm text-white">{patient.medicalRecord.pediatrician.name}</p>
            <p className="text-xs text-teal-100/80">{patient.medicalRecord.pediatrician.crm}</p>
            <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-xs text-teal-200">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-teal-300" />
                {patient.medicalRecord.pediatrician.phone}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Quick Grid Cards */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-teal-600" />
          Navegação Principal do Portal
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Prontuário Médico */}
          <button
            onClick={() => onNavigateTab('prontuario')}
            className="group p-5 bg-white rounded-2xl border border-slate-200 hover:border-teal-400 shadow-xs hover:shadow-md transition text-left relative overflow-hidden flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition flex items-center justify-between">
                <span>Prontuário Médico</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                Acesse a cópia digital completa com histórico de consultas, diagnósticos, curva de crescimento e vacinas.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span>{patient.medicalRecord.consultations.length} consultas registradas</span>
              <span className="text-teal-600 font-semibold group-hover:underline">Ver Prontuário</span>
            </div>
          </button>

          {/* Card 2: Prescrições Médicas */}
          <button
            onClick={() => onNavigateTab('prescricoes')}
            className="group p-5 bg-white rounded-2xl border border-slate-200 hover:border-teal-400 shadow-xs hover:shadow-md transition text-left relative overflow-hidden flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition">
                  Prescrições Médicas
                </h3>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
              </div>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                Medicamentos emitidos, horários das doses, posologia pediátrica por peso e assinatura digital.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className={activePrescriptions.length > 0 ? 'text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded' : 'text-slate-400'}>
                {activePrescriptions.length} receita(s) ativa(s)
              </span>
              <span className="text-teal-600 font-semibold group-hover:underline">Ver Receitas</span>
            </div>
          </button>

          {/* Card 3: Orientações Pós-Conduta */}
          <button
            onClick={() => onNavigateTab('orientacoes')}
            className="group p-5 bg-white rounded-2xl border border-slate-200 hover:border-teal-400 shadow-xs hover:shadow-md transition text-left relative overflow-hidden flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition flex items-center justify-between">
                <span>Orientações Pós-Conduta</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                Guia de cuidados adaptado por faixa etária ({ageGroupInfo.label}): febre, inalação, sinais de alerta e alimentação.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span className="text-indigo-700 font-semibold">Adaptado para {ageGroupInfo.ageRange}</span>
              <span className="text-teal-600 font-semibold group-hover:underline">Consultar Guia</span>
            </div>
          </button>

          {/* Card 4: Sugestões e Feedback */}
          <button
            onClick={() => onNavigateTab('sugestoes')}
            className="group p-5 bg-white rounded-2xl border border-slate-200 hover:border-teal-400 shadow-xs hover:shadow-md transition text-left relative overflow-hidden flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition flex items-center justify-between">
                <span>Sugestões & Feedback</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                Canal direto com a equipe médica para registrar elogios, sugestões e acompanhar respostas.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span>{patient.feedbacks.length} envio(s)</span>
              <span className="text-teal-600 font-semibold group-hover:underline">Enviar Feedback</span>
            </div>
          </button>
        </div>
      </div>

      {/* Two Column Layout: Quick Status & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Prescription / Medication Reminder Box */}
        <div className="lg:col-span-2 space-y-6">
          {activePrescriptions.length > 0 ? (
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                    <Pill className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Tratamento em Andamento</h3>
                    <p className="text-xs text-slate-500">Receita ativa emitida em {activePrescriptions[0].issueDate}</p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigateTab('prescricoes')}
                  className="text-xs text-teal-700 hover:text-teal-900 font-bold flex items-center gap-1 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-100"
                >
                  Ver Receita Completa <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-3">
                {activePrescriptions[0].medications.map((med, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{med.name}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        <strong className="text-slate-700">Dose:</strong> {med.dosage} • <strong className="text-slate-700">Frequência:</strong> {med.frequency}
                      </p>
                      {med.weightBasedDosageNote && (
                        <p className="text-[11px] text-teal-700 font-medium mt-1">
                          Calculado para o peso atual de {patient.fullName.split(' ')[0]} ({med.weightBasedDosageNote})
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {med.timeSlots.map((time, tIdx) => (
                        <span key={tIdx} className="bg-white text-slate-700 border border-slate-200 px-2 py-1 rounded-md text-xs font-mono font-semibold flex items-center gap-1">
                          <Clock className="w-3 h-3 text-teal-600" />
                          {time}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center py-8">
              <Pill className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <h3 className="font-bold text-slate-700 text-sm">Nenhuma receita com medicação ativa no momento</h3>
              <p className="text-xs text-slate-500 mt-1">
                Todas as prescrições anteriores foram concluídas ou arquivadas.
              </p>
            </div>
          )}

          {/* Latest Consultation Details */}
          {latestConsultation && (
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Última Consulta Registrada</span>
                  <h3 className="font-bold text-slate-900 text-base">{latestConsultation.reasonForVisit}</h3>
                </div>
                <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                  {latestConsultation.date}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">Diagnóstico</span>
                  <strong className="text-slate-800">{latestConsultation.diagnosis}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Médico</span>
                  <strong className="text-slate-800">{latestConsultation.doctorName}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Peso / Altura</span>
                  <strong className="text-slate-800">{latestConsultation.vitalSigns.weightKg} kg / {latestConsultation.vitalSigns.heightCm} cm</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Temperatura</span>
                  <strong className="text-slate-800">{latestConsultation.vitalSigns.temperature}</strong>
                </div>
              </div>

              <div className="text-xs text-slate-600 bg-teal-50/50 p-3 rounded-xl border border-teal-100">
                <strong className="text-teal-900 block mb-1">Recomendações Médicas:</strong>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  {latestConsultation.recommendations.map((rec, i) => (
                    <li key={i}>{rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Growth Summary & Vaccines */}
        <div className="space-y-6">
          {/* Growth Summary Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-teal-600" />
                Desenvolvimento Físico
              </span>
              <button
                onClick={() => onNavigateTab('prontuario')}
                className="text-xs text-teal-700 font-semibold hover:underline"
              >
                Ver Histórico
              </button>
            </h3>

            {latestGrowth && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-teal-50/70 rounded-xl border border-teal-100 text-center">
                    <span className="text-[10px] uppercase font-bold text-teal-700">Peso Atual</span>
                    <p className="text-xl font-black text-teal-900">{latestGrowth.weightKg} <span className="text-xs font-normal">kg</span></p>
                    <span className="text-[10px] text-teal-600">{latestGrowth.percentileWeight} da OMS</span>
                  </div>

                  <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-100 text-center">
                    <span className="text-[10px] uppercase font-bold text-indigo-700">Estatura</span>
                    <p className="text-xl font-black text-indigo-900">{latestGrowth.heightCm} <span className="text-xs font-normal">cm</span></p>
                    <span className="text-[10px] text-indigo-600">{latestGrowth.percentileHeight} da OMS</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 italic text-center">
                  Última medição realizada em {latestGrowth.date}
                </p>
              </div>
            )}
          </div>

          {/* Vaccines Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-1.5">
              <Syringe className="w-4 h-4 text-teal-600" />
              Carteira de Vacinação
            </h3>

            {pendingVaccines.length > 0 ? (
              <div className="space-y-2">
                <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 block w-fit">
                  Próxima dose prevista:
                </span>
                {pendingVaccines.map(v => (
                  <div key={v.id} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <strong className="text-slate-800 block">{v.vaccineName}</strong>
                      <span className="text-slate-500">{v.dose}</span>
                    </div>
                    <span className="text-amber-700 font-bold text-[11px] bg-white px-2 py-1 rounded border border-slate-200">
                      {v.nextDoseDate}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                <p className="text-xs text-emerald-800 font-bold">✓ Cartão Vacinal Atualizado</p>
                <p className="text-[11px] text-emerald-600 mt-0.5">Todas as doses para a faixa etária foram concluídas.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
