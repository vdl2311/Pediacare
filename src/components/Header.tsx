import React, { useState } from 'react';
import { MainTab, PatientUser } from '../types';
import { AGE_GROUPS } from '../data/mockData';
import { 
  HeartHandshake, 
  ShieldCheck, 
  Home, 
  FileText, 
  Pill, 
  BookOpen, 
  MessageSquareHeart, 
  LogOut, 
  Users,
  UserCheck,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

interface HeaderProps {
  currentPatient: PatientUser;
  activeTab: MainTab;
  onTabChange: (tab: MainTab) => void;
  onLogout: () => void;
  onSwitchPatientClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPatient,
  activeTab,
  onTabChange,
  onLogout,
  onSwitchPatientClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const ageGroupInfo = AGE_GROUPS.find(g => g.id === currentPatient.ageGroup) || AGE_GROUPS[0];

  const navItems: { id: MainTab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'home', label: 'Visão Geral', icon: <Home className="w-4 h-4" /> },
    { id: 'prontuario', label: 'Prontuário Médico', icon: <FileText className="w-4 h-4" /> },
    { 
      id: 'prescricoes', 
      label: 'Prescrições', 
      icon: <Pill className="w-4 h-4" />,
      count: currentPatient.prescriptions.filter(p => p.status === 'active').length 
    },
    { id: 'orientacoes', label: 'Orientações Pós-Conduta', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'sugestoes', label: 'Sugestões e Feedback', icon: <MessageSquareHeart className="w-4 h-4" /> },
  ];

  const handleTabClick = (tab: MainTab) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      {/* Top Banner with Hospital branding & Patient info bar */}
      <div className="bg-slate-900 text-white px-3 sm:px-4 py-2.5 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-2">
            <div className="bg-teal-500 text-slate-900 px-2 py-1 rounded-md font-bold flex items-center gap-1.5 shrink-0">
              <HeartHandshake className="w-4 h-4 text-white" />
              <span className="text-white font-black tracking-wide text-xs sm:text-sm">PEDIACARE</span>
            </div>
            <span className="text-slate-500 hidden md:inline">|</span>
            <span className="text-slate-300 font-medium hidden sm:inline text-xs sm:text-sm truncate">
              Portal do Paciente Pediátrico
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold border border-emerald-500/30 hidden lg:flex items-center gap-1 shrink-0">
              <ShieldCheck className="w-3 h-3" /> LGPD
            </span>
          </div>

          {/* Patient Quick Info & Desktop Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Active Patient Indicator */}
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/80">
              <UserCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span className="text-slate-200 font-medium max-w-[90px] sm:max-w-[140px] truncate text-xs">
                {currentPatient.fullName.split(' ')[0]}
              </span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold border hidden xs:inline-block ${ageGroupInfo.bgLight}`}>
                {ageGroupInfo.label}
              </span>
            </div>

            {/* Switch Patient button (desktop/tablet) */}
            <button
              onClick={onSwitchPatientClick}
              className="hidden md:flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1 rounded-md text-xs transition border border-slate-700"
              title="Trocar perfil de demonstração"
            >
              <Users className="w-3.5 h-3.5 text-teal-400" />
              <span>Trocar Paciente</span>
            </button>

            {/* Logout button (desktop) */}
            <button
              onClick={onLogout}
              className="hidden md:flex text-slate-400 hover:text-rose-400 transition items-center gap-1 ml-1"
              title="Sair do Portal"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="text-xs">Sair</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden bg-slate-800 hover:bg-slate-700 text-teal-400 p-2 rounded-lg border border-slate-700 transition flex items-center justify-center min-w-[40px] min-h-[40px]"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Tabs (Desktop & Horizontal Scrollable on Tablet) */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <nav className="hidden md:flex space-x-1 lg:space-x-2 py-2 overflow-x-auto scrollbar-none" aria-label="Abas de Navegação">
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                onClick={() => handleTabClick(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-medium text-sm transition whitespace-nowrap min-h-[40px] ${
                  isActive
                    ? 'bg-teal-50 text-teal-800 border border-teal-200 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span className={isActive ? 'text-teal-600' : 'text-slate-400'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.count !== undefined && item.count > 0 && (
                  <span className="ml-1 bg-teal-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Menu Drawer / Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex flex-col justify-start">
          <div className="bg-white border-b border-slate-200 shadow-xl max-h-[90vh] overflow-y-auto flex flex-col">
            {/* Mobile Drawer Top Bar */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="bg-teal-500 text-slate-900 p-1 rounded font-bold flex items-center gap-1">
                  <HeartHandshake className="w-4 h-4 text-white" />
                  <span className="text-white font-black text-xs">PEDIACARE</span>
                </div>
                <span className="text-slate-300 font-medium text-xs">Menu do Portal</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
                aria-label="Fechar menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Patient Context Card in Mobile Menu */}
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{currentPatient.fullName}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold border ${ageGroupInfo.bgLight}`}>
                    {ageGroupInfo.label}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">Prontuário: {currentPatient.prontuarioCode}</p>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSwitchPatientClick();
                }}
                className="bg-white hover:bg-slate-100 text-teal-800 text-xs font-bold px-3 py-2 rounded-xl border border-slate-300 shadow-xs flex items-center gap-1 shrink-0"
              >
                <Users className="w-3.5 h-3.5 text-teal-600" />
                <span>Trocar</span>
              </button>
            </div>

            {/* Mobile Navigation List */}
            <div className="p-3 space-y-1">
              <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Navegação do Paciente
              </div>
              {navItems.map(item => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition min-h-[48px] ${
                      isActive
                        ? 'bg-teal-600 text-white font-bold shadow-xs'
                        : 'text-slate-700 hover:bg-slate-100 active:bg-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={isActive ? 'text-teal-100' : 'text-slate-500'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.count !== undefined && item.count > 0 && (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-white text-teal-800' : 'bg-teal-100 text-teal-800'
                        }`}>
                          {item.count}
                        </span>
                      )}
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-teal-200' : 'text-slate-300'}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile Drawer Footer Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 mt-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                <span>Acesso Seguro LGPD</span>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="bg-rose-50 hover:bg-rose-100 text-rose-700 px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border border-rose-200 min-h-[40px]"
              >
                <LogOut className="w-4 h-4" />
                <span>Sair da Conta</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

