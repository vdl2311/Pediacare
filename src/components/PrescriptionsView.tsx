import React, { useState } from 'react';
import { PatientUser, Prescription } from '../types';
import { 
  Pill, 
  Printer, 
  Download, 
  Clock, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  FileCheck, 
  Calendar,
  Stethoscope,
  Info,
  QrCode
} from 'lucide-react';

interface PrescriptionsViewProps {
  patient: PatientUser;
}

export const PrescriptionsView: React.FC<PrescriptionsViewProps> = ({ patient }) => {
  const [statusFilter, setStatusFilter] = useState<'active' | 'all'>('active');
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(
    patient.prescriptions[0] || null
  );

  const filteredPrescriptions = statusFilter === 'active' 
    ? patient.prescriptions.filter(p => p.status === 'active')
    : patient.prescriptions;

  const handlePrintPrescription = (presc: Prescription) => {
    window.print();
  };

  const handleDownloadPrescription = (presc: Prescription) => {
    const textContent = `
===================================================================
             RECEITA MÉDICA PEDIÁTRICA DIGITAL
===================================================================
Paciente: ${patient.fullName}
Prontuário: ${patient.prontuarioCode}
Data de Emissão: ${presc.issueDate} | Válida até: ${presc.validUntil}
Médico Emitente: ${presc.doctorName} (${presc.doctorCRM})
Código do Documento: ${presc.code}

-------------------------------------------------------------------
MEDICAMENTOS PRESCRITOS:
-------------------------------------------------------------------
${presc.medications.map((m, i) => `
${i + 1}. ${m.name} (${m.activeIngredient})
   Posologia: ${m.dosage}
   Frequência: ${m.frequency}
   Duração: ${m.duration}
   Horários Sugeridos: ${m.timeSlots.join(' - ')}
   Instruções: ${m.instructions}
   ${m.weightBasedDosageNote ? 'Obs: ' + m.weightBasedDosageNote : ''}
`).join('\n')}

-------------------------------------------------------------------
INSTRUÇÕES GERAIS:
${presc.generalInstructions}

-------------------------------------------------------------------
Assinatura Digital / Código de Autenticidade:
${presc.digitalSignatureHash}
===================================================================
Documento emitido via Portal do Paciente Pediátrico.
    `;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Receita_${presc.code}_${patient.fullName.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-lg sm:text-xl font-bold text-slate-900">Prescrições Médicas Emitidas</h1>
            <span className="bg-emerald-100 text-emerald-800 text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
              <FileCheck className="w-3.5 h-3.5" /> Assinatura Digital ICP-Brasil
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Receitas eletrônicas do paciente {patient.fullName} para apresentação em farmácias e escolas.
          </p>
        </div>

        {/* Filter Toggle */}
        <div className="flex w-full sm:w-auto bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setStatusFilter('active')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold transition text-center ${
              statusFilter === 'active'
                ? 'bg-white text-teal-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Receitas Ativas ({patient.prescriptions.filter(p => p.status === 'active').length})
          </button>
          <button
            onClick={() => setStatusFilter('all')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold transition text-center ${
              statusFilter === 'all'
                ? 'bg-white text-teal-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Todas as Receitas ({patient.prescriptions.length})
          </button>
        </div>
      </div>

      {/* Main Prescriptions List or Empty state */}
      {filteredPrescriptions.length > 0 ? (
        <div className="space-y-6">
          {filteredPrescriptions.map(presc => (
            <div
              key={presc.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
            >
              {/* Prescription Card Header */}
              <div className="bg-slate-900 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="bg-teal-500 text-slate-950 font-bold px-2 py-0.5 rounded text-xs font-mono">
                      {presc.code}
                    </span>
                    <span className="text-xs text-slate-300">Emissão: <strong>{presc.issueDate}</strong></span>
                    <span className="text-xs text-slate-300">• Válida até: <strong>{presc.validUntil}</strong></span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">
                    Emitida por {presc.doctorName} <span className="text-xs text-teal-300 font-normal">({presc.doctorCRM})</span>
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDownloadPrescription(presc)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-teal-400" />
                    <span>Baixar TXT</span>
                  </button>

                  <button
                    onClick={() => handlePrintPrescription(presc)}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition shadow-xs flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Imprimir Receita</span>
                  </button>
                </div>
              </div>

              {/* Medications List */}
              <div className="p-5 space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Pill className="w-4 h-4 text-teal-600" />
                  Medicamentos e Posologia Pediátrica
                </h4>

                <div className="space-y-3">
                  {presc.medications.map((med, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-4 bg-slate-50 rounded-xl border border-slate-200/90 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h5 className="font-bold text-slate-900 text-base">{med.name}</h5>
                            <span className="text-[11px] bg-slate-200 text-slate-700 px-2 py-0.2 rounded font-medium">
                              {med.activeIngredient}
                            </span>
                          </div>
                          {med.weightBasedDosageNote && (
                            <p className="text-xs text-teal-800 font-semibold mt-0.5">
                              ⚖️ Dosa baseada no peso atual: {med.weightBasedDosageNote}
                            </p>
                          )}
                        </div>

                        <span className="text-xs font-bold text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shrink-0">
                          Duração: {med.duration}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div>
                          <strong className="text-slate-700 block">Dose e Frequência:</strong>
                          <p className="text-slate-800 font-medium">{med.dosage} — {med.frequency}</p>
                        </div>

                        <div>
                          <strong className="text-slate-700 block">Horários Recomendados:</strong>
                          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                            {med.timeSlots.map((time, tIdx) => (
                              <span key={tIdx} className="bg-teal-100 text-teal-900 font-mono font-bold px-2 py-0.5 rounded text-xs flex items-center gap-1 border border-teal-200">
                                <Clock className="w-3 h-3 text-teal-700" />
                                {time}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200">
                        <strong className="text-slate-800">Modo de Usar / Instruções:</strong> {med.instructions}
                      </div>
                    </div>
                  ))}
                </div>

                {/* General Instructions & Digital Signature */}
                <div className="pt-2 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-100">
                  <div className="md:col-span-2 text-xs bg-amber-50/60 p-3 rounded-xl border border-amber-200/80">
                    <strong className="text-amber-900 block mb-1">Orientações do Médico para este Tratamento:</strong>
                    <p className="text-amber-950">{presc.generalInstructions}</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-emerald-700 font-bold text-[11px] mb-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Autenticação Digital Ativa</span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-mono break-all">
                        {presc.digitalSignatureHash}
                      </p>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2 text-right">Validação via QR Code Pediátrico</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center">
          <Pill className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="font-bold text-slate-800">Nenhuma prescrição encontrada com o filtro selecionado</h3>
          <p className="text-xs text-slate-500 mt-1">
            Alterne o filtro para "Todas as Receitas" para visualizar prescrições anteriores.
          </p>
        </div>
      )}
    </div>
  );
};
