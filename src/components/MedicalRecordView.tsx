import React, { useState } from 'react';
import { MedicalRecord, PatientUser } from '../types';
import { 
  FileText, 
  Printer, 
  Download, 
  Search, 
  Syringe, 
  Activity, 
  User, 
  Phone, 
  CheckCircle, 
  Clock, 
  Paperclip, 
  ShieldCheck,
  Calendar,
  Stethoscope,
  ChevronDown,
  ChevronUp,
  Share2
} from 'lucide-react';

interface MedicalRecordViewProps {
  patient: PatientUser;
}

export const MedicalRecordView: React.FC<MedicalRecordViewProps> = ({ patient }) => {
  const [activeSection, setActiveSection] = useState<'consultations' | 'growth' | 'vaccines'>('consultations');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedConsultationId, setExpandedConsultationId] = useState<string | null>(
    patient.medicalRecord.consultations[0]?.id || null
  );

  const consultations = patient.medicalRecord.consultations.filter(c => 
    c.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.reasonForVisit.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.date.includes(searchTerm)
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCopy = () => {
    const textData = `
===================================================================
    PEDIACARE - CÓPIA DIGITAL DO PRONTUÁRIO MÉDICO PEDIÁTRICO
===================================================================
Paciente: ${patient.fullName}
Prontuário: ${patient.prontuarioCode}
Data de Nascimento: ${patient.dateOfBirth}
Tipo Sanguíneo: ${patient.medicalRecord.bloodType}
Responsável: ${patient.responsibleName} (${patient.responsibleRelationship}) - ${patient.responsiblePhone}
Pediatra: ${patient.medicalRecord.pediatrician.name} (${patient.medicalRecord.pediatrician.crm})

Alergias Conhecidas: ${patient.medicalRecord.knownAllergies.join(', ') || 'Nenhuma'}
Condições Crônicas: ${patient.medicalRecord.chronicConditions.join(', ') || 'Nenhuma'}

-------------------------------------------------------------------
HISTÓRICO DE CONSULTAS
-------------------------------------------------------------------
${patient.medicalRecord.consultations.map(c => `
Data: ${c.date} | Dra/Dr: ${c.doctorName} (${c.doctorCRM})
Motivo: ${c.reasonForVisit}
Diagnóstico: ${c.diagnosis} (CID: ${c.icdCode || 'N/A'})
Sinais Vitais: Peso ${c.vitalSigns.weightKg}kg | Altura ${c.vitalSigns.heightCm}cm | Temp: ${c.vitalSigns.temperature}
Notas Clínicas: ${c.summaryNotes}
Recomendações:
${c.recommendations.map(r => `  - ${r}`).join('\n')}
`).join('\n---\n')}

-------------------------------------------------------------------
CARTEIRA DE VACINAÇÃO
-------------------------------------------------------------------
${patient.medicalRecord.vaccinations.map(v => `
Vacina: ${v.vaccineName} (${v.dose}) - Status: ${v.status === 'completed' ? 'CONCLUÍDA em ' + v.dateAdministered : 'PENDENTE (Prevista para ' + v.nextDoseDate + ')'}
`).join('\n')}

===================================================================
Documento emitido via Portal do Paciente Pediátrico.
Validação LGPD & Autenticidade Digital
===================================================================
    `;

    const blob = new Blob([textData], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Prontuario_Pediatrico_${patient.fullName.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar for Printing / Downloading */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">Cópia Digital do Prontuário Médico</h1>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
              <ShieldCheck className="w-3 h-3" /> Cópia Oficial
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Histórico clínico consolidado do paciente {patient.fullName} (Prontuário: {patient.prontuarioCode}).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadCopy}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-2 rounded-xl text-xs font-semibold transition border border-slate-300"
          >
            <Download className="w-4 h-4 text-teal-700" />
            <span>Baixar Cópia Digital</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition shadow-xs"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir / Salvar PDF</span>
          </button>
        </div>
      </div>

      {/* Patient Summary Header Card */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Paciente Pediátrico</span>
          <strong className="text-sm text-white font-bold">{patient.fullName}</strong>
          <span className="block text-slate-300 mt-0.5">Nasc: {patient.dateOfBirth}</span>
        </div>

        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Responsável Legal</span>
          <strong className="text-slate-200 block">{patient.responsibleName} ({patient.responsibleRelationship})</strong>
          <span className="text-slate-400">{patient.responsiblePhone}</span>
        </div>

        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Alergias & Condições</span>
          <strong className="text-rose-300 block">
            {patient.medicalRecord.knownAllergies.length > 0 ? patient.medicalRecord.knownAllergies.join(', ') : 'Sem alergias declaradas'}
          </strong>
          <span className="text-slate-300">{patient.medicalRecord.chronicConditions.join(', ') || 'Sem doenças crônicas'}</span>
        </div>

        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Pediatra Acompanhante</span>
          <strong className="text-teal-300 block">{patient.medicalRecord.pediatrician.name}</strong>
          <span className="text-slate-400">{patient.medicalRecord.pediatrician.crm}</span>
        </div>
      </div>

      {/* Navigation Sub-Tabs inside Prontuário */}
      <div className="flex border-b border-slate-200 space-x-2 sm:space-x-4 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveSection('consultations')}
          className={`py-2.5 px-1 sm:px-2 font-bold text-xs sm:text-sm border-b-2 transition flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
            activeSection === 'consultations'
              ? 'border-teal-600 text-teal-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Stethoscope className="w-4 h-4" />
          <span>Consultas & Atendimentos ({patient.medicalRecord.consultations.length})</span>
        </button>

        <button
          onClick={() => setActiveSection('growth')}
          className={`py-2.5 px-1 sm:px-2 font-bold text-xs sm:text-sm border-b-2 transition flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
            activeSection === 'growth'
              ? 'border-teal-600 text-teal-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Curva de Crescimento</span>
        </button>

        <button
          onClick={() => setActiveSection('vaccines')}
          className={`py-2.5 px-1 sm:px-2 font-bold text-xs sm:text-sm border-b-2 transition flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
            activeSection === 'vaccines'
              ? 'border-teal-600 text-teal-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Syringe className="w-4 h-4" />
          <span>Carteira de Vacinas</span>
        </button>
      </div>

      {/* SECTION 1: CONSULTATIONS */}
      {activeSection === 'consultations' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar por diagnóstico, médico, motivo ou data..."
              className="w-full text-xs text-slate-800 outline-none bg-transparent"
            />
          </div>

          <div className="space-y-3">
            {consultations.length > 0 ? (
              consultations.map(c => {
                const isExpanded = expandedConsultationId === c.id;
                return (
                  <div
                    key={c.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition"
                  >
                    <div
                      onClick={() => setExpandedConsultationId(isExpanded ? null : c.id)}
                      className="p-4 bg-slate-50/70 hover:bg-slate-100 cursor-pointer flex items-center justify-between gap-4 transition"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 font-bold flex items-center justify-center shrink-0">
                          <Stethoscope className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-slate-900 text-sm">{c.reasonForVisit}</span>
                            {c.icdCode && (
                              <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-mono font-bold">
                                CID: {c.icdCode}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {c.doctorName} ({c.specialty}) • {c.doctorCRM}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold bg-white text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200">
                          {c.date}
                        </span>
                        {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-5 space-y-4 text-xs border-t border-slate-200">
                        {/* Vital Signs Grid */}
                        <div>
                          <h4 className="font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-2">
                            Sinais Vitais na Consulta
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                              <span className="text-slate-400 block text-[10px]">Peso</span>
                              <strong className="text-slate-800 text-sm">{c.vitalSigns.weightKg} kg</strong>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                              <span className="text-slate-400 block text-[10px]">Altura</span>
                              <strong className="text-slate-800 text-sm">{c.vitalSigns.heightCm} cm</strong>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                              <span className="text-slate-400 block text-[10px]">Temperatura Axilar</span>
                              <strong className="text-slate-800 text-sm">{c.vitalSigns.temperature}</strong>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                              <span className="text-slate-400 block text-[10px]">Frequência Cardíaca</span>
                              <strong className="text-slate-800 text-sm">{c.vitalSigns.heartRate}</strong>
                            </div>
                          </div>
                        </div>

                        {/* Chief Complaint & Clinical Notes */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100">
                            <strong className="text-amber-900 block mb-1">Queixa Principal / Relato do Responsável:</strong>
                            <p className="text-slate-700 leading-relaxed">{c.chiefComplaint}</p>
                          </div>

                          <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100">
                            <strong className="text-teal-900 block mb-1">Avaliação Pediátrica & Exame Físico:</strong>
                            <p className="text-slate-700 leading-relaxed">{c.summaryNotes}</p>
                          </div>
                        </div>

                        {/* Recommendations */}
                        <div>
                          <strong className="text-slate-800 block mb-1">Conduta e Recomendações:</strong>
                          <ul className="list-disc list-inside space-y-1 text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                            {c.recommendations.map((r, idx) => (
                              <li key={idx}>{r}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Attachments if any */}
                        {c.attachments && c.attachments.length > 0 && (
                          <div className="pt-2">
                            <strong className="text-slate-700 text-[11px] block mb-1.5">Documentos Anexados:</strong>
                            <div className="flex gap-2 flex-wrap">
                              {c.attachments.map((att, i) => (
                                <div key={i} className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 font-medium text-xs">
                                  <Paperclip className="w-3.5 h-3.5 text-slate-500" />
                                  <span>{att.name}</span>
                                  <span className="text-[10px] text-slate-400">({att.size})</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
                Nenhum registro de consulta encontrado para essa busca.
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 2: GROWTH CHART TABLE */}
      {activeSection === 'growth' && (
        <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Histórico e Percentis de Crescimento (OMS)</h3>
              <p className="text-xs text-slate-500">
                Acompanhamento periódico de peso e estatura de {patient.fullName}.
              </p>
            </div>
            <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
              {patient.medicalRecord.growthHistory.length} medições
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <th className="p-3">Data</th>
                  <th className="p-3">Idade (meses)</th>
                  <th className="p-3">Peso (kg)</th>
                  <th className="p-3">Percentil Peso</th>
                  <th className="p-3">Estatura (cm)</th>
                  <th className="p-3">Percentil Estatura</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patient.medicalRecord.growthHistory.map((g, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="p-3 font-semibold text-slate-800">{g.date}</td>
                    <td className="p-3 text-slate-600">{g.ageMonths} meses</td>
                    <td className="p-3 font-bold text-teal-700">{g.weightKg} kg</td>
                    <td className="p-3">
                      <span className="bg-teal-50 text-teal-800 px-2 py-0.5 rounded font-mono text-[11px]">
                        {g.percentileWeight}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-indigo-700">{g.heightCm} cm</td>
                    <td className="p-3">
                      <span className="bg-indigo-50 text-indigo-800 px-2 py-0.5 rounded font-mono text-[11px]">
                        {g.percentileHeight}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 3: VACCINES */}
      {activeSection === 'vaccines' && (
        <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Carteira Digital de Vacinação Infantil</h3>
              <p className="text-xs text-slate-500">
                Registro oficial de imunização de acordo com o Calendário Nacional do Ministério da Saúde.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {patient.medicalRecord.vaccinations.map(v => (
              <div
                key={v.id}
                className={`p-4 rounded-xl border flex items-start justify-between gap-3 ${
                  v.status === 'completed'
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-amber-50/50 border-amber-200'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 text-sm">{v.vaccineName}</span>
                    <span className="text-[10px] font-semibold bg-white text-slate-700 px-2 py-0.2 rounded border border-slate-200">
                      {v.dose}
                    </span>
                  </div>
                  {v.status === 'completed' ? (
                    <p className="text-xs text-emerald-800 mt-1 flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      Aplicada em <strong>{v.dateAdministered}</strong>
                    </p>
                  ) : (
                    <p className="text-xs text-amber-800 mt-1 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      Previsão de dose: <strong>{v.nextDoseDate}</strong>
                    </p>
                  )}
                </div>

                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${
                  v.status === 'completed'
                    ? 'bg-emerald-600 text-white border-emerald-700'
                    : 'bg-amber-600 text-white border-amber-700'
                }`}>
                  {v.status === 'completed' ? 'Concluída' : 'Pendente'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
