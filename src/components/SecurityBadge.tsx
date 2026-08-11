import React from 'react';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export const SecurityBadge: React.FC = () => {
  return (
    <footer className="mt-12 bg-white border-t border-slate-200 py-6 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 border border-teal-100">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
              <span>Portal Criptografado & Proteção de Dados LGPD Pediátrica</span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.2 rounded-full">Ativo</span>
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Acesso restrito ao responsável legal e equipe médica autorizada com registro de auditoria.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-slate-400 flex-wrap justify-center">
          <span className="flex items-center gap-1">
            <Lock className="w-3.5 h-3.5 text-teal-600" /> SSL 256-bit
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-teal-600" /> Prontuário Digital Certificado
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Assinatura Médica Eletrônica
          </span>
        </div>
      </div>
    </footer>
  );
};
