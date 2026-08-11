import { AgeGroupInfo, PatientUser, PostCareGuidance } from '../types';

export const AGE_GROUPS: AgeGroupInfo[] = [
  {
    id: 'baby',
    label: 'Bebês',
    ageRange: '0 a 2 anos',
    icon: 'Baby',
    color: 'text-pink-600',
    bgLight: 'bg-pink-50 border-pink-200 text-pink-700',
    description: 'Cuidados intensivos com amamentação, febre alta, vacinação e acompanhamento de marcos do desenvolvimento.'
  },
  {
    id: 'toddler',
    label: 'Primeira Infância',
    ageRange: '3 a 6 anos',
    icon: 'Smile',
    color: 'text-amber-600',
    bgLight: 'bg-amber-50 border-amber-200 text-amber-700',
    description: 'Instruções lúdicas sobre remédios na colher, repouso brincalhão, hidratação e higiene das mãos.'
  },
  {
    id: 'child',
    label: 'Escolares',
    ageRange: '7 a 10 anos',
    icon: 'Sparkles',
    color: 'text-emerald-600',
    bgLight: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    description: 'Comunicação direta e participativa para a criança entender o tratamento e se sentir responsável.'
  },
  {
    id: 'adolescent',
    label: 'Pré-Adolescentes',
    ageRange: '11 a 14 anos',
    icon: 'Heart',
    color: 'text-indigo-600',
    bgLight: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    description: 'Orientação autônoma e respeitosa com linguagem clara sobre medicação, atividades físicas e bem-estar.'
  }
];

export const INITIAL_GUIDANCE_LIST: PostCareGuidance[] = [
  // 0 - 2 anos (Bebês)
  {
    id: 'guide-1',
    title: 'Cuidados pós-Sintomas Gripais e Febre em Bebês',
    category: 'fever',
    targetAgeGroup: 'baby',
    summary: 'Orientações fundamentais para manejo de febre, hidratação e repouso em bebês até 2 anos.',
    keyInstructions: [
      'Ofereça leite materno ou fórmula em livre demanda para manter o bebê sempre hidratado.',
      'Mantenha a criança com roupas leves e confortáveis; evite agasalhar em excesso durante episódios febris.',
      'Aplique soro fisiológico 0,9% em ambas as narinas antes de cada mamada e antes de dormir.',
      'Administre o antitérmico prescrito pelo pediatra estritamente de acordo com o intervalo de horas recomendado.'
    ],
    warningSigns: [
      'Febre persistente acima de 38,5°C que não cede após o antitérmico.',
      'Dificuldade para respirar (costelas afundando ou respiração muito rápida).',
      'Prostração intensa, sonolência excessiva ou choro inconsolável por mais de 2 horas.',
      'Recusa total de líquidos com fralda seca por mais de 6 horas.'
    ],
    kidFriendlyMessage: 'Mamãe e papai estão cuidando de você com carinho e colinho quente para a febre passar logo!',
    recommendedDiet: ['Leite materno / Fórmula infantil', 'Água de coco (se liberado pelo pediatra)', 'Sopa morna batida'],
    updatedAt: '2026-08-01'
  },
  {
    id: 'guide-2',
    title: 'Manejo Pós-Vacinação e Reações Locais',
    category: 'medication_care',
    targetAgeGroup: 'baby',
    summary: 'Como aliviar o desconforto local e febre baixa pós-vacinas infantis.',
    keyInstructions: [
      'Faça compressa fria (com gaze ou pano limpo umedecido) no local da aplicação por 10 a 15 minutos.',
      'Não massageie ou esfregue o local da injeção.',
      'Banhos mornos ajudam a relaxar e diminuir a irritabilidade.',
      'Monitore a temperatura axilar a cada 4 horas.'
    ],
    warningSigns: [
      'Inchaço ou vermelhidão excessiva se espalhando além do local da aplicação.',
      'Convulsão febril ou episódios de hipotonia (bebê muito "murchinho").',
      'Febre superior a 39°C.'
    ],
    kidFriendlyMessage: 'As gotinhas e picadinhas de amor criaram um escudo mágico dentro do seu corpinho!',
    updatedAt: '2026-07-28'
  },

  // 3 - 6 anos (Primeira Infância)
  {
    id: 'guide-3',
    title: 'Recuperação de Quadro Gastrointestinal (Vômito e Diarreia)',
    category: 'gastrointestinal',
    targetAgeGroup: 'toddler',
    summary: 'Guia de hidratação oral e reintrodução alimentar suave para crianças de 3 a 6 anos.',
    keyInstructions: [
      'Ofereça Solução de Reidratação Oral (SRO) em pequenas colheradas a cada 5-10 minutos (não dê em copos grandes de uma vez).',
      'Evite sucos industrializados, refrigerantes, alimentos gordurosos e doces concentrados.',
      'Mantenha repouso relativo com atividades calmas (desenhos, leitura de historinhas).',
      'Lave bem as mãos com água e sabão após trocar fraldas ou usar o banheiro.'
    ],
    warningSigns: [
      'Olhos fundos, boca muito seca sem saliva e ausência de lágrimas ao chorar.',
      'Mais de 4 episódios de vômito em menos de 2 horas.',
      'Presença de sangue ou muco nas fezes.',
      'Dor abdominal forte e contínua que faz a criança dobrar as pernas.'
    ],
    kidFriendlyMessage: 'O seu barriguinho precisa de uma folga de super-herói! Tome o xarope da força em golquinhos de passarinho!',
    recommendedDiet: ['Soro de reidratação oral', 'Banana maçã e maçã raspada', 'Arroz branco com franguinho desfiado', 'Torrada sem manteiga'],
    updatedAt: '2026-08-05'
  },
  {
    id: 'guide-4',
    title: 'Cuidados Pós-Inalação e Tosse Noturna',
    category: 'respiratory',
    targetAgeGroup: 'toddler',
    summary: 'Orientações para lavagem nasal e uso correto do espaçador.',
    keyInstructions: [
      'Realize lavagem nasal com soro fisiológico antes das refeições e antes de deitar.',
      'Use o espaçador com máscara cobrindo nariz e boca perfeitamente durante a medicação inalatória.',
      'Mantenha o ambiente bem ventilado e livre de poeira, mofo ou fumaça de cigarro.',
      'Eleve levemente a cabeceira da cama da criança para facilitar a respiração à noite.'
    ],
    warningSigns: [
      'Chiado no peito ("gatinho") muito ruidoso.',
      'Criança fazendo esforço para respirar, com batimento das asas do nariz.',
      'Lábios ou unhas arroxeadas ou pálidas.'
    ],
    kidFriendlyMessage: 'Respire fundo na máscarinha mágica de astronauta para o pulmãozinho ficar bem forte!',
    updatedAt: '2026-08-08'
  },

  // 7 - 10 anos (Escolares)
  {
    id: 'guide-5',
    title: 'Guia Pós-Atendimento para Asma e Crises Alérgicas',
    category: 'respiratory',
    targetAgeGroup: 'child',
    summary: 'Como manter o plano de ação respiratório e evitar gatilhos alérgicos no dia a dia escolar.',
    keyInstructions: [
      'Siga estritamente o plano de medicação preventiva diária conforme a receita médica.',
      'Mantenha a medicação de resgate (bombinha) sempre na mochila da escola com autorização e aviso à professora.',
      'Evite exercícios físicos intensos em dias muito frios ou secos até liberação do médico.',
      'Anote em um diário os episódios de falta de ar para apresentar na próxima consulta.'
    ],
    warningSigns: [
      'A medicação de resgate não alivia a falta de ar por mais de 20 minutos.',
      'Incapacidade de falar frases completas sem pausar para respirar.',
      'Sensação de aperto forte no peito.'
    ],
    kidFriendlyMessage: 'Você é o capitão da sua saúde! Lembre-se de usar seu espaçador direitinho e contar para a professora se sentir cansaço.',
    updatedAt: '2026-08-02'
  },
  {
    id: 'guide-6',
    title: 'Cuidados em Traumas Leves e Escoriações Infantil',
    category: 'general_post_op',
    targetAgeGroup: 'child',
    summary: 'Higiene de curativos e repouso pós-quedas ou arranhões de atividades.',
    keyInstructions: [
      'Lave o local com água e sabão neutro delicadamente e troque o curativo limpo diariamente.',
      'Aplique a pomada dermatológica indicada pelo pediatra 2 a 3 vezes ao dia.',
      'Não remova as casquinhas da ferida para evitar cicatrizes e infecções.',
      'Evite banho de piscina ou mar até a cicatrização completa da pele.'
    ],
    warningSigns: [
      'Presença de secreção amarelada (pús), calor excessivo ou vermelhidão se espalhando.',
      'Dor forte e pulsante na região ferida.',
      'Aparecimento de febre após a lesão.'
    ],
    kidFriendlyMessage: 'Sua pele é super resistente e já está se reconstruindo! Deixe o curativo proteger seu escudo.',
    updatedAt: '2026-07-20'
  },

  // 11 - 14 anos (Pré-Adolescentes)
  {
    id: 'guide-7',
    title: 'Autonomia no Tratamento Antibiótico e Rotina Escolar',
    category: 'medication_care',
    targetAgeGroup: 'adolescent',
    summary: 'Orientações para o pré-adolescente gerenciar seus horários de medicação com segurança.',
    keyInstructions: [
      'Configure alarmes no celular ou relógio nos horários exatos prescritos pelo médico.',
      'Nunca interrompa o uso do antibiótico antes do prazo final, mesmo que se sinta 100% curado.',
      'Tome o medicamento com um copo cheio de água (evite refrigerantes ou leites dependendo da medicação).',
      'Informe seus pais ou responsáveis caso sinta enjoo, dor de cabeça ou alergias.'
    ],
    warningSigns: [
      'Manchas vermelhas na pele ou coceira intensa pelo corpo (sinais de alergia medicamentosa).',
      'Inchaço nos lábios, olhos ou garganta.',
      'Diarréia severa ou dores abdominais intensas.'
    ],
    kidFriendlyMessage: 'Gerenciar seus remédios nos horários certos faz parte do seu crescimento. Conta com a gente se tiver dúvidas!',
    updatedAt: '2026-08-10'
  },
  {
    id: 'guide-8',
    title: 'Alimentação e Bem-Estar no Retorno às Atividades Físicas',
    category: 'nutrition',
    targetAgeGroup: 'adolescent',
    summary: 'Recomendações nutricionais e de descanso pós-período de convalescença.',
    keyInstructions: [
      'Beba pelo menos 2 litros de água por dia para manter o corpo totalmente hidratado.',
      'Priorize boas noites de sono (8 a 10 horas) para regeneração celular e imunidade.',
      'Retorne aos esportes e educação física de forma gradual, ouvindo os sinais do seu corpo.',
      'Consuma frutas ricas em vitamina C (laranja, acerola, kiwi) e vegetais de folhas escuras.'
    ],
    warningSigns: [
      'Tontura ou desmaios durante ou após exercícios leves.',
      'Palpitações no coração desproporcionais ao esforço.',
      'Cansaço extremo que dificulta realizar tarefas diárias.'
    ],
    updatedAt: '2026-08-04'
  }
];

export const DEMO_PATIENTS: PatientUser[] = [
  {
    id: 'patient-1',
    prontuarioCode: 'PED-2026-1042',
    cpfResponsible: '123.456.789-00',
    fullName: 'Sofia Castro Oliveira',
    dateOfBirth: '2022-04-15', // 4 anos (child / toddler)
    gender: 'female',
    responsibleName: 'Helena Castro Oliveira',
    responsibleRelationship: 'Mãe',
    responsiblePhone: '(11) 98765-4321',
    email: 'helena.oliveira@email.com',
    ageGroup: 'toddler',
    avatarUrl: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=250&q=80',
    medicalRecord: {
      patientId: 'patient-1',
      bloodType: 'A+',
      knownAllergies: ['Dipirona (Erupção leve)', 'Poeira / Ácaros'],
      chronicConditions: ['Rinite Alérgica Leve'],
      emergencyContact: {
        name: 'Helena Castro Oliveira',
        relationship: 'Mãe',
        phone: '(11) 98765-4321'
      },
      pediatrician: {
        name: 'Dra. Beatriz Mendes Arantes',
        crm: 'CRM/SP 145.890',
        phone: '(11) 3344-5566',
        clinic: 'Clínica Pediátrica Pediatria & Vida'
      },
      growthHistory: [
        { date: '2022-04-15', ageMonths: 0, weightKg: 3.4, heightCm: 49.5, percentileWeight: 'p50', percentileHeight: 'p50' },
        { date: '2022-10-15', ageMonths: 6, weightKg: 7.8, heightCm: 67.0, percentileWeight: 'p60', percentileHeight: 'p55' },
        { date: '2023-04-15', ageMonths: 12, weightKg: 9.9, heightCm: 75.2, percentileWeight: 'p55', percentileHeight: 'p50' },
        { date: '2024-04-15', ageMonths: 24, weightKg: 12.3, heightCm: 86.8, percentileWeight: 'p50', percentileHeight: 'p52' },
        { date: '2025-04-15', ageMonths: 36, weightKg: 14.8, heightCm: 96.0, percentileWeight: 'p52', percentileHeight: 'p55' },
        { date: '2026-04-15', ageMonths: 48, weightKg: 16.5, heightCm: 104.2, percentileWeight: 'p50', percentileHeight: 'p50' }
      ],
      vaccinations: [
        { id: 'v1', vaccineName: 'BCG e Hepatite B', dose: 'Única / 1ª Dose', dateAdministered: '2022-04-16', status: 'completed' },
        { id: 'v2', vaccineName: 'Pentavalente & VIP', dose: '3ª Dose', dateAdministered: '2022-10-18', status: 'completed' },
        { id: 'v3', vaccineName: 'Tríplice Viral (SCR)', dose: '1ª Dose', dateAdministered: '2023-04-20', status: 'completed' },
        { id: 'v4', vaccineName: 'Febre Amarela', dose: 'Reforço', dateAdministered: '2026-04-18', status: 'completed' },
        { id: 'v5', vaccineName: 'Gripe Influenza Triavalente', dose: 'Anual 2026', dateAdministered: '2026-05-10', status: 'completed' },
        { id: 'v6', vaccineName: 'DTP & Poliomielite (VOP)', dose: '2º Reforço (5 anos)', dateAdministered: '2027-04-15', status: 'pending', nextDoseDate: '2027-04-15' }
      ],
      consultations: [
        {
          id: 'c-101',
          date: '2026-08-05',
          doctorName: 'Dra. Beatriz Mendes Arantes',
          doctorCRM: 'CRM/SP 145.890',
          specialty: 'Pediatria Geral',
          reasonForVisit: 'Quadro Agressivo de Tosse Seca e Febre Baixa Noturna (37.9°C)',
          chiefComplaint: 'Mãe relata tosse seca há 3 dias com piora à noite e secreção hialina nasal.',
          diagnosis: 'IVAS (Infecção das Vias Aéreas Superiores) de Origem Viral / Rinossinusite Leve',
          icdCode: 'J06.9',
          vitalSigns: {
            temperature: '37.8 °C',
            heartRate: '108 bpm',
            bloodPressure: '95/60 mmHg',
            oxygenSaturation: '98%',
            weightKg: 16.5,
            heightCm: 104.2
          },
          summaryNotes: 'Paciente em bom estado geral, acianótica, anictérica, ativa e reativa. Oroscopia com hiperemia leve de orofaringe sem placas. Ausculta pulmonar com murmúrio vesicular presente bilateralmente, sem ruídos adventícios.',
          recommendations: [
            'Lavagem nasal vigorosa com Soro Fisiológico 0.9% (5ml por narina) 4x ao dia.',
            'Hidratação oral abundante (água, sucos naturais e chás mornos).',
            'Manter uso de Antitérmico/Analgésico se T >= 37.8°C conforme receita.',
            'Retornar em 5 dias se persistência de febre ou aparecimento de falta de ar.'
          ],
          attachments: [
            { name: 'Atestado_Acompanhamento_Mae.pdf', type: 'PDF', size: '240 KB' },
            { name: 'Guia_Orientações_Respiratorias.pdf', type: 'PDF', size: '512 KB' }
          ]
        },
        {
          id: 'c-100',
          date: '2026-04-15',
          doctorName: 'Dra. Beatriz Mendes Arantes',
          doctorCRM: 'CRM/SP 145.890',
          specialty: 'Pediatria Geral - Puericultura',
          reasonForVisit: 'Consulta Periódica de Puericultura de 4 Anos',
          chiefComplaint: 'Acompanhamento de rotina, desenvolvimento neuropsicomotor e atualização do cartão vacinal.',
          diagnosis: 'Criança Hígida em Puericultura de Rotina',
          icdCode: 'Z00.1',
          vitalSigns: {
            temperature: '36.6 °C',
            heartRate: '100 bpm',
            weightKg: 16.5,
            heightCm: 104.2
          },
          summaryNotes: 'Desenvolvimento dentro dos parâmetros esperados para a idade de 4 anos. Linguagem fluente, ótima coordenação motora grossa e fina.',
          recommendations: [
            'Manter rotina de alimentação variada e colorida.',
            'Encaminhar para exame oftalmológico preventivo pré-escolar.',
            'Reforçar hábitos de higiene bucal com creme dental fluoretado.'
          ]
        }
      ]
    },
    prescriptions: [
      {
        id: 'presc-201',
        code: 'RX-2026-88912',
        issueDate: '2026-08-05',
        validUntil: '2026-08-15',
        doctorName: 'Dra. Beatriz Mendes Arantes',
        doctorCRM: 'CRM/SP 145.890',
        status: 'active',
        medications: [
          {
            name: 'Paracetamol Solução Oral 200mg/mL',
            activeIngredient: 'Paracetamol',
            dosage: '16 gotas (8mg/kg por dose)',
            frequency: 'De 6 em 6 horas (Se febre >= 37.8°C ou dor)',
            duration: '3 a 5 dias',
            instructions: 'Pingar diretamente na colher dosadora ou diluir em pequena quantidade de água. Não ultrapassar 4 doses em 24h.',
            timeSlots: ['06:00', '12:00', '18:00', '00:00'],
            weightBasedDosageNote: 'Cálculo para 16.5 kg'
          },
          {
            name: 'Maresis Baby / Soro Fisiológico 0,9% Spray Nasal',
            activeIngredient: 'Cloreto de Sódio 0.9%',
            dosage: '1 a 2 jatos em cada narina',
            frequency: 'De 4 em 4 horas e antes de dormir',
            duration: '7 dias',
            instructions: 'Limpar bem as narinas antes de aplicar. Pode ser usado com maior frequência se houver congestão nasal.',
            timeSlots: ['08:00', '12:00', '16:00', '20:00']
          }
        ],
        generalInstructions: 'Manter a criança bem hidratada. Se surgir chiado no peito, sonolência excessiva ou febre acima de 38.5°C por mais de 48h, procurar o pronto atendimento pediátrico.',
        digitalSignatureHash: 'a8f9c2d1e0b3458291a2e3f4b5c6d7e8f90123456789abcdef'
      }
    ],
    feedbacks: [
      {
        id: 'fb-1',
        patientId: 'patient-1',
        patientName: 'Sofia Castro Oliveira',
        authorType: 'responsible',
        authorName: 'Helena Castro Oliveira',
        category: 'atendimento',
        rating: 5,
        satisfactionEmoji: '😊',
        subject: 'Atendimento humanizado e rápido no pronto atendimento',
        message: 'Gostaria de elogiar a Dra. Beatriz pelo carinho com a Sofia na consulta do dia 05/08. A área kids da recepção ajudou muito a acalmar minha filha enquanto aguardávamos.',
        allowContact: true,
        isAnonymous: false,
        status: 'responded',
        createdAt: '2026-08-06 10:15',
        response: {
          respondedBy: 'Coordenação de Atendimento Pediátrico',
          respondedAt: '2026-08-07 14:20',
          message: 'Ficamos muito felizes em saber, Helena! Transmitimos seu carinho para a Dra. Beatriz e toda a equipe. Desejamos uma rápida recuperação para a Sofia!'
        }
      }
    ]
  },
  {
    id: 'patient-2',
    prontuarioCode: 'PED-2026-2099',
    cpfResponsible: '987.654.321-11',
    fullName: 'Lucas Gabriel dos Santos',
    dateOfBirth: '2025-09-10', // 11 meses (baby)
    gender: 'male',
    responsibleName: 'Carlos Eduardo Santos',
    responsibleRelationship: 'Pai',
    responsiblePhone: '(11) 97111-2233',
    email: 'carlos.santos@email.com',
    ageGroup: 'baby',
    avatarUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=250&q=80',
    medicalRecord: {
      patientId: 'patient-2',
      bloodType: 'O+',
      knownAllergies: ['Sem alergias conhecidas'],
      chronicConditions: ['Nenhuma'],
      emergencyContact: {
        name: 'Carlos Eduardo Santos',
        relationship: 'Pai',
        phone: '(11) 97111-2233'
      },
      pediatrician: {
        name: 'Dr. Fernando Siqueira Prado',
        crm: 'CRM/SP 120.340',
        phone: '(11) 3344-9900',
        clinic: 'Centro Hospitalar Infantil'
      },
      growthHistory: [
        { date: '2025-09-10', ageMonths: 0, weightKg: 3.2, heightCm: 48.0, percentileWeight: 'p50', percentileHeight: 'p50' },
        { date: '2026-03-10', ageMonths: 6, weightKg: 7.9, heightCm: 66.5, percentileWeight: 'p55', percentileHeight: 'p50' },
        { date: '2026-07-10', ageMonths: 10, weightKg: 9.4, heightCm: 73.0, percentileWeight: 'p50', percentileHeight: 'p52' }
      ],
      vaccinations: [
        { id: 'v201', vaccineName: 'BCG e Hepatite B', dose: 'Nascimento', dateAdministered: '2025-09-11', status: 'completed' },
        { id: 'v202', vaccineName: 'Pneumocócica 10V', dose: '2ª Dose', dateAdministered: '2025-11-12', status: 'completed' },
        { id: 'v203', vaccineName: 'Meningocócica C', dose: 'Reforço 12 meses', dateAdministered: '2026-09-10', status: 'pending', nextDoseDate: '2026-09-10' }
      ],
      consultations: [
        {
          id: 'c-201',
          date: '2026-07-10',
          doctorName: 'Dr. Fernando Siqueira Prado',
          doctorCRM: 'CRM/SP 120.340',
          specialty: 'Pediatria e Neonatologia',
          reasonForVisit: 'Puericultura dos 10 meses e introdução alimentar avançada',
          chiefComplaint: 'Pai quer orientações sobre consistência das papas e suplementação de ferro.',
          diagnosis: 'Desenvolvimento neuropsicomotor e somatométrico normal',
          icdCode: 'Z00.1',
          vitalSigns: {
            temperature: '36.5 °C',
            heartRate: '115 bpm',
            weightKg: 9.4,
            heightCm: 73.0
          },
          summaryNotes: 'Bebê ativo, engatinhando com agilidade, fala "mama" e "papa". Boa aceitação de alimentos em pedaços macios.',
          recommendations: [
            'Manter amamentação/fórmula associada a 3 refeições salgadas diárias.',
            'Manter suplementação preventiva de Vitamina D e Ferro elementar.'
          ]
        }
      ]
    },
    prescriptions: [],
    feedbacks: []
  },
  {
    id: 'patient-3',
    prontuarioCode: 'PED-2026-3012',
    cpfResponsible: '456.789.123-22',
    fullName: 'Gabriel Ribeiro Mendonça',
    dateOfBirth: '2014-03-22', // 12 anos (adolescent)
    gender: 'male',
    responsibleName: 'Patricia Ribeiro Mendonça',
    responsibleRelationship: 'Mãe',
    responsiblePhone: '(11) 96543-2109',
    email: 'patricia.mendonca@email.com',
    ageGroup: 'adolescent',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80',
    medicalRecord: {
      patientId: 'patient-3',
      bloodType: 'B+',
      knownAllergies: ['Penicilina'],
      chronicConditions: ['Asma Brônquica Moderada'],
      emergencyContact: {
        name: 'Patricia Ribeiro Mendonça',
        relationship: 'Mãe',
        phone: '(11) 96543-2109'
      },
      pediatrician: {
        name: 'Dr. Ricardo Alencar Viana',
        crm: 'CRM/SP 98.765',
        phone: '(11) 3388-7711',
        clinic: 'Instituto de Pneumologia Pediátrica'
      },
      growthHistory: [
        { date: '2024-03-22', ageMonths: 120, weightKg: 34.0, heightCm: 138.0, percentileWeight: 'p60', percentileHeight: 'p60' },
        { date: '2025-03-22', ageMonths: 132, weightKg: 38.5, heightCm: 145.2, percentileWeight: 'p58', percentileHeight: 'p62' },
        { date: '2026-03-22', ageMonths: 144, weightKg: 43.2, heightCm: 152.0, percentileWeight: 'p55', percentileHeight: 'p60' }
      ],
      vaccinations: [
        { id: 'v301', vaccineName: 'HPV Quadrivalente', dose: '2ª Dose', dateAdministered: '2025-09-22', status: 'completed' },
        { id: 'v302', vaccineName: 'Meningocócica ACWY', dose: 'Dose de reforço 11-12 anos', dateAdministered: '2026-03-22', status: 'completed' }
      ],
      consultations: [
        {
          id: 'c-301',
          date: '2026-06-18',
          doctorName: 'Dr. Ricardo Alencar Viana',
          doctorCRM: 'CRM/SP 98.765',
          specialty: 'Pneumologia Pediátrica',
          reasonForVisit: 'Acompanhamento do Plano de Controle da Asma',
          chiefComplaint: 'Paciente refere 2 episódios leves de falta de ar durante treinos de natação no mês passado.',
          diagnosis: 'Asma Brônquica sob Controle Parcial',
          icdCode: 'J45.0',
          vitalSigns: {
            temperature: '36.4 °C',
            heartRate: '78 bpm',
            bloodPressure: '105/70 mmHg',
            oxygenSaturation: '99%',
            weightKg: 43.2,
            heightCm: 152.0
          },
          summaryNotes: 'Ausculta limpa. Pico de fluxo expiratório (PFE) em 88% do previsto. Ajustado plano profilático com bombinha de corticoide inalatório.',
          recommendations: [
            'Manter uso profilático diário de Budesonida 200mcg à noite.',
            'Uso de Salbutamol 100mcg pré-exercício (2 jatos 15 min antes da natação).',
            'Manter acompanhamento com diário do pico de fluxo.'
          ]
        }
      ]
    },
    prescriptions: [
      {
        id: 'presc-301',
        code: 'RX-2026-99001',
        issueDate: '2026-06-18',
        validUntil: '2026-12-18',
        doctorName: 'Dr. Ricardo Alencar Viana',
        doctorCRM: 'CRM/SP 98.765',
        status: 'active',
        medications: [
          {
            name: 'Budesonida Spray Inalatório 200 mcg',
            activeIngredient: 'Budesonida',
            dosage: '1 jato em cada narina / inalação oral com espaçador',
            frequency: '12 em 12 horas (Profilaxia Contínua)',
            duration: '6 meses',
            instructions: 'Lavar a boca e gargarejar com água após cada aplicação para evitar candidíase oral.',
            timeSlots: ['08:00', '20:00']
          },
          {
            name: 'Salbutamol Aerossol 100 mcg (Resgate)',
            activeIngredient: 'Sulfato de Salbutamol',
            dosage: '2 jatos com espaçador',
            frequency: '15 min antes de atividades físicas ou em crises de falta de ar',
            duration: 'Uso se necessário',
            instructions: 'Inalar com o espaçador, segurando a respiração por 10 segundos em cada jato.',
            timeSlots: ['Conforme demanda / Treino']
          }
        ],
        generalInstructions: 'Levar a medicação de resgate para a escola e treinos esportivos.',
        digitalSignatureHash: 'c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8'
      }
    ],
    feedbacks: []
  }
];
