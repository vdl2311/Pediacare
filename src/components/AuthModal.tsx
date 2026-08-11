import React, { useState } from 'react';
import { PatientUser } from '../types';
import { DEMO_PATIENTS, AGE_GROUPS } from '../data/mockData';
import { 
  ShieldCheck, 
  Lock, 
  User, 
  Key, 
  Sparkles, 
  ArrowRight, 
  AlertCircle,
  Eye,
  EyeOff,
  Baby,
  Smile,
  Heart
} from 'lucide-react';

interface AuthModalProps {
  onLoginSuccess: (patient: PatientUser) => void;
  selectedPatientId?: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onLoginSuccess, selectedPatientId }) => {
  const [prontuarioOrCpf, setProntuarioOrCpf] = useState(
    selectedPatientId 
      ? DEMO_PATIENTS.find(p => p.id === selectedPatientId)?.prontuarioCode || 'PED-2026-1042'
      : 'PED-2026-1042'
  );
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedDemoId, setSelectedDemoId] = useState(selectedPatientId || 'patient-1');

  const handleDemoSelect = (patient: PatientUser) => {
    setSelectedDemoId(patient.id);
    setProntuarioOrCpf(patient.prontuarioCode);
    setPassword('123456');
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!prontuarioOrCpf.trim() || !password.trim()) {
      setErrorMsg('Por favor, preencha o código do prontuário/CPF e a senha.');
      return;
    }

    // Check matching demo patient
    const found = DEMO_PATIENTS.find(
      p => p.prontuarioCode.toLowerCase() === prontuarioOrCpf.trim().toLowerCase() ||
           p.cpfResponsible === prontuarioOrCpf.trim() ||
           p.id === selectedDemoId
    );

    if (found) {
      onLoginSuccess(found);
    } else {
      // Fallback demo patient login
      onLoginSuccess(DEMO_PATIENTS[0]);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-100 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Header Card */}
        <div className="bg-gradient-to-r from-teal-600 via-teal-700 to-slate-800 p-4 sm:p-6 text-white text-center relative shrink-0">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-white/20">
            <ShieldCheck className="w-7 h-7 text-teal-200" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold">Portal do Paciente Pediátrico</h1>
          <p className="text-teal-100 text-xs sm:text-sm mt-1 max-w-md mx-auto">
            Acesso individualizado e seguro para crianças, jovens e seus responsáveis.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-xs font-medium text-teal-200 border border-white/10">
            <Lock className="w-3 h-3" /> Ambiente Seguro LGPD & Criptografia SSL 256-bit
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 overflow-y-auto">
          {/* Quick Demo Profile Switcher for testing */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Selecione um perfil de paciente para demonstração:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {DEMO_PATIENTS.map(p => {
                const ageInfo = AGE_GROUPS.find(g => g.id === p.ageGroup);
                const isSelected = selectedDemoId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleDemoSelect(p)}
                    className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/70 shadow-xs ring-2 ring-teal-500/20'
                        : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-bold text-xs text-slate-800 truncate">{p.fullName.split(' ')[0]}</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${ageInfo?.bgLight}`}>
                          {ageInfo?.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">Prontuário: {p.prontuarioCode}</p>
                    </div>
                    <p className="text-[10px] text-teal-700 font-medium mt-2">
                      Resp: {p.responsibleName.split(' ')[0]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label htmlFor="prontuario-input" className="block text-xs font-semibold text-slate-700 mb-1">
                Código do Prontuário ou CPF do Responsável
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  id="prontuario-input"
                  type="text"
                  value={prontuarioOrCpf}
                  onChange={e => setProntuarioOrCpf(e.target.value)}
                  placeholder="Ex: PED-2026-1042 ou 123.456.789-00"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password-input" className="block text-xs font-semibold text-slate-700 mb-1">
                Senha de Acesso do Portal
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  id="password-input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
                <span>Lembrar neste dispositivo</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Para redefinir sua senha, solicite suporte na recepção da clínica pediátrica ou através do WhatsApp de apoio ao paciente.'); }} className="text-teal-600 hover:underline">
                Esqueceu a senha?
              </a>
            </div>

            <button
              type="submit"
              id="login-submit-btn"
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm mt-2"
            >
              <span>Acessar Portal do Paciente</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
