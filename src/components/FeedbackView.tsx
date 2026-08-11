import React, { useState } from 'react';
import { FeedbackItem, PatientUser } from '../types';
import { 
  MessageSquareHeart, 
  Send, 
  Star, 
  CheckCircle, 
  Clock, 
  User, 
  ShieldCheck, 
  AlertCircle,
  MessageCircle,
  Heart,
  Smile,
  Frown,
  Meh,
  Laugh
} from 'lucide-react';

interface FeedbackViewProps {
  patient: PatientUser;
  onAddFeedback: (feedback: FeedbackItem) => void;
}

export const FeedbackView: React.FC<FeedbackViewProps> = ({ patient, onAddFeedback }) => {
  const [authorType, setAuthorType] = useState<'responsible' | 'patient'>('responsible');
  const [authorName, setAuthorName] = useState(
    authorType === 'responsible' ? patient.responsibleName : patient.fullName
  );
  const [category, setCategory] = useState<FeedbackItem['category']>('atendimento');
  const [rating, setRating] = useState<number>(5);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [allowContact, setAllowContact] = useState(true);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const emojiOptions = [
    { value: 1, emoji: '😡', label: 'Muito Insatisfeito' },
    { value: 2, emoji: '🙁', label: 'Insatisfeito' },
    { value: 3, emoji: '😐', label: 'Regular' },
    { value: 4, emoji: '😊', label: 'Satisfeito' },
    { value: 5, emoji: '🤩', label: 'Excelente' },
  ];

  const handleAuthorTypeChange = (type: 'responsible' | 'patient') => {
    setAuthorType(type);
    setAuthorName(type === 'responsible' ? patient.responsibleName : patient.fullName);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      alert('Por favor, preencha o assunto e a mensagem de feedback.');
      return;
    }

    const newFeedback: FeedbackItem = {
      id: `fb-${Date.now()}`,
      patientId: patient.id,
      patientName: patient.fullName,
      authorType,
      authorName: isAnonymous ? 'Anônimo' : (authorName || 'Responsável'),
      category,
      rating,
      satisfactionEmoji: emojiOptions.find(e => e.value === rating)?.emoji || '😊',
      subject,
      message,
      allowContact: !isAnonymous && allowContact,
      isAnonymous,
      status: 'pending',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      response: {
        respondedBy: 'Ouvidoria & Qualidade Pediátrica',
        respondedAt: new Date().toISOString().substring(0, 10),
        message: 'Agradecemos sinceramente pelo seu feedback! Ele já foi registrado em nossa ouvidoria e nossa equipe de coordenação pediátrica avaliará sua mensagem com todo carinho.'
      }
    };

    onAddFeedback(newFeedback);
    setSubmittedSuccess(true);
    setSubject('');
    setMessage('');

    setTimeout(() => {
      setSubmittedSuccess(false);
    }, 6000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">Espaço de Sugestões e Feedback</h1>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-200">
              Canal de Apoio Pediátrico
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Sua opinião é essencial para aprimorarmos continuamente o acolhimento, consultas e ambiente da nossa clínica pediátrica.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Submit Feedback Form */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <MessageSquareHeart className="w-5 h-5 text-amber-600" />
            <span>Enviar Nova Sugestão ou Elogio</span>
          </h2>

          {submittedSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-sm">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                Feedback enviado com sucesso!
              </p>
              <p>Sua mensagem foi entregue diretamente para a equipe de ouvidoria pediátrica.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Who is sending */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">
                Quem está enviando a mensagem?
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleAuthorTypeChange('responsible')}
                  className={`p-2.5 rounded-xl border font-semibold text-center transition ${
                    authorType === 'responsible'
                      ? 'bg-teal-50 border-teal-600 text-teal-900 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Responsável ({patient.responsibleRelationship})
                </button>
                <button
                  type="button"
                  onClick={() => handleAuthorTypeChange('patient')}
                  className={`p-2.5 rounded-xl border font-semibold text-center transition ${
                    authorType === 'patient'
                      ? 'bg-teal-50 border-teal-600 text-teal-900 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  O próprio Paciente ({patient.fullName.split(' ')[0]})
                </button>
              </div>
            </div>

            {/* Author Name & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nome do Autor:
                </label>
                <input
                  type="text"
                  value={isAnonymous ? 'Anônimo' : authorName}
                  onChange={e => setAuthorName(e.target.value)}
                  disabled={isAnonymous}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-teal-500 disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Categoria do Feedback:
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:bg-white font-medium text-slate-700"
                >
                  <option value="atendimento">Atendimento Médico / Equipe</option>
                  <option value="instalacoes">Instalações e Espaço Infantil</option>
                  <option value="portal">Portal do Paciente e Tecnologia</option>
                  <option value="orientacoes">Orientações e Receitas</option>
                  <option value="geral">Geral / Outros Assuntos</option>
                </select>
              </div>
            </div>

            {/* Satisfaction Rating */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">
                Nível de Satisfação:
              </label>
              <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
                {emojiOptions.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRating(opt.value)}
                    className={`p-1.5 sm:p-2.5 rounded-xl border flex flex-col items-center justify-center transition min-h-[54px] ${
                      rating === opt.value
                        ? 'bg-amber-50 border-amber-500 shadow-xs ring-2 ring-amber-400/30'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-lg sm:text-xl mb-0.5">{opt.emoji}</span>
                    <span className="text-[9px] sm:text-[10px] font-bold text-slate-700 text-center leading-tight truncate w-full px-0.5">
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="feedback-subject" className="block font-bold text-slate-700 mb-1">
                Assunto do Feedback:
              </label>
              <input
                id="feedback-subject"
                type="text"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                placeholder="Ex: Elogio ao atendimento da recepcionista, sugestão de brinquedos na sala de espera..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="feedback-message" className="block font-bold text-slate-700 mb-1">
                Mensagem / Detalhes:
              </label>
              <textarea
                id="feedback-message"
                rows={4}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Escreva sua mensagem com detalhes. Todas as mensagens são analisadas pela coordenação pediátrica."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {/* Checkboxes */}
            <div className="space-y-2 pt-1 border-t border-slate-100">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={e => setIsAnonymous(e.target.checked)}
                  className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-slate-700">Enviar de forma totalmente anônima</span>
              </label>

              {!isAnonymous && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowContact}
                    onChange={e => setAllowContact(e.target.checked)}
                    className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-slate-700">Permitir que a ouvidoria entre em contato pelo telefone/e-mail para retorno</span>
                </label>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition shadow-md flex items-center justify-center gap-2 text-sm mt-2"
            >
              <Send className="w-4 h-4" />
              <span>Enviar Feedback para a Coordenação</span>
            </button>
          </form>
        </div>

        {/* Right Side: History of Feedbacks & Responses */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
              <MessageCircle className="w-4 h-4 text-teal-600" />
              <span>Histórico de Feedbacks Enviados ({patient.feedbacks.length})</span>
            </h3>

            {patient.feedbacks.length > 0 ? (
              <div className="space-y-4">
                {patient.feedbacks.map(fb => (
                  <div
                    key={fb.id}
                    className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="text-lg">{fb.satisfactionEmoji}</span>
                        <span className="font-bold text-slate-900">{fb.subject}</span>
                      </div>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                        {fb.status === 'responded' ? 'Respondido' : 'Em Análise'}
                      </span>
                    </div>

                    <p className="text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 italic">
                      "{fb.message}"
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>Por: <strong>{fb.authorName}</strong></span>
                      <span>Enviado em {fb.createdAt}</span>
                    </div>

                    {/* Official Response */}
                    {fb.response && (
                      <div className="mt-2 pt-2 border-t border-slate-200 bg-teal-50/70 p-3 rounded-lg border border-teal-100 space-y-1">
                        <strong className="text-teal-900 block text-[11px] flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-teal-700" />
                          Resposta Oficial ({fb.response.respondedBy}):
                        </strong>
                        <p className="text-slate-800 leading-relaxed text-[11px]">
                          {fb.response.message}
                        </p>
                        <span className="text-[10px] text-teal-700 block text-right mt-1">
                          Respondido em {fb.response.respondedAt}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-slate-400 text-xs">
                <MessageSquareHeart className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                Nenhum feedback registrado anteriormente para este paciente.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
