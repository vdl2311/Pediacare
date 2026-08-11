import React, { useState } from 'react';
import { MainTab, PatientUser, FeedbackItem } from './types';
import { DEMO_PATIENTS } from './data/mockData';
import { Header } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { HomeOverview } from './components/HomeOverview';
import { MedicalRecordView } from './components/MedicalRecordView';
import { PrescriptionsView } from './components/PrescriptionsView';
import { PostCareGuidanceView } from './components/PostCareGuidanceView';
import { FeedbackView } from './components/FeedbackView';
import { SecurityBadge } from './components/SecurityBadge';

export default function App() {
  const [patientsList, setPatientsList] = useState<PatientUser[]>(DEMO_PATIENTS);
  const [currentPatientId, setCurrentPatientId] = useState<string>('patient-1');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true); // Pre-authenticated for instant demo preview
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<MainTab>('home');

  const currentPatient = patientsList.find(p => p.id === currentPatientId) || patientsList[0];

  const handleLoginSuccess = (patient: PatientUser) => {
    setCurrentPatientId(patient.id);
    setIsAuthenticated(true);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowAuthModal(true);
  };

  const handleAddFeedback = (newFeedback: FeedbackItem) => {
    setPatientsList(prev => prev.map(p => {
      if (p.id === currentPatient.id) {
        return {
          ...p,
          feedbacks: [newFeedback, ...p.feedbacks]
        };
      }
      return p;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-100/70 font-sans text-slate-800 flex flex-col justify-between selection:bg-teal-500 selection:text-white">
      <div>
        {/* Main Header */}
        <Header
          currentPatient={currentPatient}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onLogout={handleLogout}
          onSwitchPatientClick={() => setShowAuthModal(true)}
        />

        {/* Auth Modal Overlay */}
        {(showAuthModal || !isAuthenticated) && (
          <AuthModal
            onLoginSuccess={handleLoginSuccess}
            selectedPatientId={currentPatientId}
          />
        )}

        {/* Main Content Area according to active tab */}
        <main className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6">
          {activeTab === 'home' && (
            <HomeOverview
              patient={currentPatient}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'prontuario' && (
            <MedicalRecordView
              patient={currentPatient}
            />
          )}

          {activeTab === 'prescricoes' && (
            <PrescriptionsView
              patient={currentPatient}
            />
          )}

          {activeTab === 'orientacoes' && (
            <PostCareGuidanceView
              patient={currentPatient}
            />
          )}

          {activeTab === 'sugestoes' && (
            <FeedbackView
              patient={currentPatient}
              onAddFeedback={handleAddFeedback}
            />
          )}
        </main>
      </div>

      <SecurityBadge />
    </div>
  );
}
