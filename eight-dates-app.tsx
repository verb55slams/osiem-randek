import React, { useState, useEffect } from 'react';
import { Heart, Lock, MessageCircle, DollarSign, Users, Sparkles, Compass, Star, ChevronRight, CheckCircle, Circle, Award, TrendingUp, Calendar, Menu, X } from 'lucide-react';

const EightDatesApp = () => {
  // Stan główny aplikacji
  const [currentView, setCurrentView] = useState('onboarding');
  const [userData, setUserData] = useState({
    names: { partner1: '', partner2: '' },
    relationshipStage: '',
    timeSpent: 0,
    completedModules: [],
    dailyCheckIns: [],
    exercises: {},
    badges: [],
    stats: {
      trustLevel: 5,
      datesCompleted: 0,
      bidsTracked: 0,
      turnTowardsRate: 0
    }
  });
  const [currentModule, setCurrentModule] = useState(null);
  const [currentExercise, setCurrentExercise] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  // Moduły
  const modules = [
    {
      id: 1,
      title: 'Zaufanie i Zaangażowanie',
      icon: Lock,
      color: 'from-blue-500 to-blue-600',
      description: 'Fundament waszej relacji',
      sections: ['Teoria', 'Ćwiczenia', 'Narzędzia'],
      estimatedTime: '2-3 godziny'
    },
    {
      id: 2,
      title: 'Rozwiązywanie Konfliktów',
      icon: MessageCircle,
      color: 'from-purple-500 to-purple-600',
      description: 'Jak kłócić się konstruktywnie',
      sections: ['Teoria', 'Ćwiczenia', 'Narzędzia'],
      estimatedTime: '2-3 godziny'
    },
    {
      id: 3,
      title: 'Seks i Intymność',
      icon: Heart,
      color: 'from-pink-500 to-pink-600',
      description: 'Podtrzymanie pasji',
      sections: ['Teoria', 'Ćwiczenia', 'Narzędzia'],
      estimatedTime: '2-3 godziny'
    },
    {
      id: 4,
      title: 'Praca i Pieniądze',
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      description: 'Finanse i równowaga',
      sections: ['Teoria', 'Ćwiczenia', 'Narzędzia'],
      estimatedTime: '2-3 godziny'
    },
    {
      id: 5,
      title: 'Rodzina',
      icon: Users,
      color: 'from-yellow-500 to-yellow-600',
      description: 'Wasza wizja rodziny',
      sections: ['Teoria', 'Ćwiczenia', 'Narzędzia'],
      estimatedTime: '2-3 godziny'
    },
    {
      id: 6,
      title: 'Zabawa i Przygoda',
      icon: Sparkles,
      color: 'from-orange-500 to-orange-600',
      description: 'Radość w związku',
      sections: ['Teoria', 'Ćwiczenia', 'Narzędzia'],
      estimatedTime: '2-3 godziny'
    },
    {
      id: 7,
      title: 'Rozwój i Duchowość',
      icon: Compass,
      color: 'from-teal-500 to-teal-600',
      description: 'Wspólne znaczenie',
      sections: ['Teoria', 'Ćwiczenia', 'Narzędzia'],
      estimatedTime: '2-3 godziny'
    },
    {
      id: 8,
      title: 'Marzenia',
      icon: Star,
      color: 'from-indigo-500 to-indigo-600',
      description: 'Wasze życiowe cele',
      sections: ['Teoria', 'Ćwiczenia', 'Narzędzia'],
      estimatedTime: '2-3 godziny'
    }
  ];

  // Komponent Onboarding
  const Onboarding = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
      partner1: '',
      partner2: '',
      relationshipStage: '',
      challenges: []
    });

    const stages = [
      'Randkujemy',
      'Zaręczeni',
      'Nowożeńcy (< 2 lata)',
      'Małżeństwo (2-10 lat)',
      'Długoterminowe (> 10 lat)'
    ];

    const challenges = [
      'Komunikacja',
      'Konflikty',
      'Intymność',
      'Pieniądze',
      'Czas dla siebie',
      'Rodzina',
      'Rutyna'
    ];

    const handleComplete = () => {
      setUserData({
        ...userData,
        names: { partner1: formData.partner1, partner2: formData.partner2 },
        relationshipStage: formData.relationshipStage
      });
      setCurrentView('dashboard');
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
          <div className="mb-8">
            <div className="flex items-center justify-center mb-4">
              <Heart className="w-12 h-12 text-rose-500" />
            </div>
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
              8 Randek
            </h1>
            <p className="text-center text-gray-600">
              Przewodnik po rozmowach, które wzmocnią waszą relację
            </p>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Poznajmy się! 👋
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Imię Partnera 1
                </label>
                <input
                  type="text"
                  value={formData.partner1}
                  onChange={(e) => setFormData({...formData, partner1: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="Wprowadź imię"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Imię Partnera 2
                </label>
                <input
                  type="text"
                  value={formData.partner2}
                  onChange={(e) => setFormData({...formData, partner2: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="Wprowadź imię"
                />
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={!formData.partner1 || !formData.partner2}
                className="w-full bg-rose-500 text-white py-3 rounded-lg font-semibold hover:bg-rose-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Dalej
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800">
                W jakiej fazie jest wasza relacja?
              </h2>
              <div className="space-y-3">
                {stages.map((stage) => (
                  <button
                    key={stage}
                    onClick={() => {
                      setFormData({...formData, relationshipStage: stage});
                      setStep(3);
                    }}
                    className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-rose-500 hover:bg-rose-50 transition text-left"
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Jakie są wasze największe wyzwania? (wybierz do 3)
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {challenges.map((challenge) => (
                  <button
                    key={challenge}
                    onClick={() => {
                      const current = formData.challenges;
                      if (current.includes(challenge)) {
                        setFormData({
                          ...formData,
                          challenges: current.filter(c => c !== challenge)
                        });
                      } else if (current.length < 3) {
                        setFormData({
                          ...formData,
                          challenges: [...current, challenge]
                        });
                      }
                    }}
                    className={`p-3 rounded-lg border-2 transition ${
                      formData.challenges.includes(challenge)
                        ? 'border-rose-500 bg-rose-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {challenge}
                  </button>
                ))}
              </div>
              <button
                onClick={handleComplete}
                className="w-full bg-rose-500 text-white py-3 rounded-lg font-semibold hover:bg-rose-600 transition"
              >
                Zaczynamy! 🚀
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Komponent Dashboard
  const Dashboard = () => {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Heart className="w-8 h-8 text-rose-500" />
              <div>
                <h1 className="text-xl font-bold text-gray-800">8 Randek</h1>
                <p className="text-sm text-gray-600">
                  {userData.names.partner1} & {userData.names.partner2}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden"
            >
              {showMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Statystyki */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Ukończone moduły</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {userData.completedModules.length}/8
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Poziom zaufania</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {userData.stats.trustLevel}/10
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Randki</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {userData.stats.datesCompleted}
                  </p>
                </div>
                <Calendar className="w-8 h-8 text-rose-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Odznaki</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {userData.badges.length}
                  </p>
                </div>
                <Award className="w-8 h-8 text-yellow-500" />
              </div>
            </div>
          </div>

          {/* Daily Check-in */}
          <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl p-6 mb-8 text-white">
            <h3 className="text-xl font-semibold mb-2">Poranny Check-in ☀️</h3>
            <p className="mb-4">Zacznijcie dzień od połączenia się ze sobą</p>
            <button
              onClick={() => setCurrentView('checkin')}
              className="bg-white text-rose-500 px-6 py-2 rounded-lg font-semibold hover:bg-rose-50 transition"
            >
              Rozpocznij Check-in
            </button>
          </div>

          {/* Moduły */}
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Wasze 8 Rozmów
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {modules.map((module) => {
              const Icon = module.icon;
              const isCompleted = userData.completedModules.includes(module.id);
              return (
                <button
                  key={module.id}
                  onClick={() => {
                    setCurrentModule(module);
                    setCurrentView('module');
                  }}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition text-left relative overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${module.color}`} />
                  {isCompleted && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    </div>
                  )}
                  <Icon className={`w-8 h-8 mb-3 bg-gradient-to-r ${module.color} text-transparent`} style={{WebkitBackgroundClip: 'text', backgroundClip: 'text'}} />
                  <h3 className="font-semibold text-gray-800 mb-2">
                    {module.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {module.description}
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>⏱️ {module.estimatedTime}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Komponent Daily Check-in
  const DailyCheckIn = () => {
    const [answers, setAnswers] = useState({
      mood: 0,
      todayPlan: '',
      gratitude: ''
    });

    const moods = ['😔', '😕', '😐', '🙂', '😊'];

    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setCurrentView('dashboard')}
            className="mb-4 text-gray-600 hover:text-gray-800 flex items-center"
          >
            ← Wróć
          </button>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Poranny Check-in ☀️
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Jak się dziś czujesz?
                </label>
                <div className="flex justify-between">
                  {moods.map((mood, index) => (
                    <button
                      key={index}
                      onClick={() => setAnswers({...answers, mood: index + 1})}
                      className={`text-4xl p-3 rounded-lg transition ${
                        answers.mood === index + 1
                          ? 'bg-rose-100 scale-110'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Co ciekawego dziś w Twoim dniu?
                </label>
                <textarea
                  value={answers.todayPlan}
                  onChange={(e) => setAnswers({...answers, todayPlan: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  rows="3"
                  placeholder="Opowiedz swojemu partnerowi..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Za co jesteś dzisiaj wdzięczny/a?
                </label>
                <textarea
                  value={answers.gratitude}
                  onChange={(e) => setAnswers({...answers, gratitude: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  rows="3"
                  placeholder="Może to być coś małego..."
                />
              </div>

              <button
                onClick={() => {
                  setUserData({
                    ...userData,
                    dailyCheckIns: [...userData.dailyCheckIns, {
                      date: new Date().toISOString(),
                      ...answers
                    }]
                  });
                  setCurrentView('dashboard');
                }}
                disabled={!answers.mood}
                className="w-full bg-rose-500 text-white py-3 rounded-lg font-semibold hover:bg-rose-600 transition disabled:bg-gray-300"
              >
                Zapisz Check-in ✓
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Komponent Module View - MODUŁ 1: ZAUFANIE
  const ModuleView = () => {
    const [section, setSection] = useState('theory');
    
    if (!currentModule) return null;

    const module1Content = {
      theory: {
        title: 'Fundament Relacji: Zaufanie',
        content: [
          {
            type: 'text',
            content: 'Zaufanie to tlen, którym oddycha wasz związek. Bez niego nawet najsilniejsza miłość nie przetrwa.'
          },
          {
            type: 'quote',
            content: 'Pary-mistrzowie zwracają się w stronę ofert partnera w 86% przypadków. Pary-katastrofy: tylko w 33%.',
            author: 'John Gottman'
          },
          {
            type: 'section',
            title: 'Co Oznacza Prawdziwe Zaangażowanie?',
            content: 'Zaangażowanie to codzienny wybór. Nie jest to jednorazowa decyzja podjęta w dniu ślubu. To setki małych momentów, w których wybieracie siebie nawzajem - gdy jesteście zmęczeni, zestresowani, gdy ktoś atrakcyjny pojawia się na waszej drodze.'
          },
          {
            type: 'list',
            title: '10 Sposobów Niszczenia Zaufania:',
            items: [
              'Niestawienie się na czas',
              'Nie traktowanie partnera jako priorytetu',
              'Nieobecność gdy partner cierpi',
              'Niedotrzymywanie obietnic',
              'Kłamstwa i tajemnice',
              'Poniżanie w miejscach publicznych',
              'Niewierność emocjonalna lub fizyczna',
              'Krytykowanie przy innych',
              'Grożenie odejściem',
              'Przemoc fizyczna lub emocjonalna'
            ]
          },
          {
            type: 'highlight',
            content: '💡 Kluczowa zasada: Zaufanie buduje się latami, a niszczy w sekundach. Ale można je odbudować - krok po kroku.'
          }
        ]
      },
      exercises: [
        {
          id: 'ex1',
          title: '99 Sposobów Miłości',
          description: 'Zakreśl sposoby, w jakie kochasz swojego partnera',
          time: '15 min',
          type: 'checklist'
        },
        {
          id: 'ex2',
          title: 'Historia Mojego Zaufania',
          description: 'Nagraj audio o swoich doświadczeniach z zaufaniem',
          time: '20 min',
          type: 'audio'
        },
        {
          id: 'ex3',
          title: 'Rytuał Potwierdzenia',
          description: '7-dniowe wyzwanie codziennej wdzięczności',
          time: '5 min/dzień',
          type: 'daily'
        },
        {
          id: 'ex4',
          title: 'Kontrakt Zaangażowania',
          description: 'Wspólnie stwórzcie wasz kodeks relacji',
          time: '45 min',
          type: 'document'
        }
      ],
      tools: [
        {
          id: 'tool1',
          title: 'Trust Thermometer',
          description: 'Codzienne sprawdzanie poziomu zaufania',
          icon: '🌡️'
        },
        {
          id: 'tool2',
          title: 'Bid Tracker',
          description: 'Śledzenie "zwrotów w stronę"',
          icon: '📊'
        },
        {
          id: 'tool3',
          title: '6-Second Kiss Challenge',
          description: '14-dniowe wyzwanie pocałunków',
          icon: '💋'
        }
      ]
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <button
              onClick={() => setCurrentView('dashboard')}
              className="mb-2 text-gray-600 hover:text-gray-800 flex items-center"
            >
              ← Wróć do Dashboard
            </button>
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${currentModule.color}`}>
                <currentModule.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  {currentModule.title}
                </h1>
                <p className="text-gray-600">{currentModule.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex space-x-8">
              {['theory', 'exercises', 'tools'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSection(tab)}
                  className={`py-4 border-b-2 font-medium transition ${
                    section === tab
                      ? 'border-rose-500 text-rose-600'
                      : 'border-transparent text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {tab === 'theory' && '📚 Teoria'}
                  {tab === 'exercises' && '🛠️ Ćwiczenia'}
                  {tab === 'tools' && '🎮 Narzędzia'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          {section === 'theory' && (
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                {module1Content.theory.title}
              </h2>
              <div className="space-y-6">
                {module1Content.theory.content.map((item, index) => (
                  <div key={index}>
                    {item.type === 'text' && (
                      <p className="text-gray-700 leading-relaxed">{item.content}</p>
                    )}
                    {item.type === 'quote' && (
                      <div className="bg-rose-50 border-l-4 border-rose-500 p-4 my-4">
                        <p className="text-gray-800 italic">"{item.content}"</p>
                        <p className="text-sm text-gray-600 mt-2">- {item.author}</p>
                      </div>
                    )}
                    {item.type === 'section' && (
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                          {item.title}
                        </h3>
                        <p className="text-gray-700 leading-relaxed">{item.content}</p>
                      </div>
                    )}
                    {item.type === 'list' && (
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                          {item.title}
                        </h3>
                        <ul className="space-y-2">
                          {item.items.map((listItem, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-rose-500 mr-2">•</span>
                              <span className="text-gray-700">{listItem}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {item.type === 'highlight' && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-gray-800">{item.content}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'exercises' && (
            <div className="space-y-4">
              {module1Content.exercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {exercise.title}
                    </h3>
                    <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                      ⏱️ {exercise.time}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{exercise.description}</p>
                  <button
                    onClick={() => {
                      setCurrentExercise(exercise);
                      setCurrentView('exercise');
                    }}
                    className="bg-rose-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-rose-600 transition"
                  >
                    Rozpocznij ćwiczenie →
                  </button>
                </div>
              ))}
            </div>
          )}

          {section === 'tools' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {module1Content.tools.map((tool) => (
                <div
                  key={tool.id}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition cursor-pointer"
                >
                  <div className="text-4xl mb-3">{tool.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{tool.description}</p>
                  <button className="text-rose-500 font-semibold hover:text-rose-600">
                    Uruchom narzędzie →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Komponent Exercise - "99 Sposobów Miłości"
  const ExerciseView = () => {
    const [checkedItems, setCheckedItems] = useState([]);
    
    const loveWays = [
      'Całujesz mnie namiętnie bez powodu',
      'Stajesz po mojej stronie, gdy ktoś mnie atakuje',
      'Wspierasz moje osobiste marzenie',
      'Jesteś godny/a zaufania',
      'Kochałaś/eś moją rodzinę',
      'Pocieszałaś/eś mnie, gdy się bałem/am',
      'Razem przeżyliśmy wspaniałe przygody',
      'Dobrze nam się razem podróżuje',
      'Łatwo się razem śmialiśmy',
      'Graliśmy razem i dobrze się bawiliśmy',
      'Nauczyliśmy się sobie nawzajem ufać',
      'Byłeś świetnym wsparciem',
      'Znasz mnie dobrze',
      'Słucham Cię naprawdę',
      'Jesteś po mojej stronie'
    ];

    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => setCurrentView('module')}
            className="mb-4 text-gray-600 hover:text-gray-800 flex items-center"
          >
            ← Wróć do modułu
          </button>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              99 Sposobów, w Jakie Kocham Cię
            </h2>
            <p className="text-gray-600 mb-6">
              Zaznacz wszystkie sposoby, w jakie kochasz swojego partnera. Następnie podziel się tym z nim/nią.
            </p>

            <div className="space-y-3 mb-6">
              {loveWays.map((way, index) => (
                <label
                  key={index}
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checkedItems.includes(index)}
                    onChange={() => {
                      if (checkedItems.includes(index)) {
                        setCheckedItems(checkedItems.filter(i => i !== index));
                      } else {
                        setCheckedItems([...checkedItems, index]);
                      }
                    }}
                    className="mt-1 w-5 h-5 text-rose-500 rounded focus:ring-rose-500"
                  />
                  <span className="text-gray-700">{way}</span>
                </label>
              ))}
            </div>

            <div className="bg-rose-50 rounded-lg p-4 mb-6">
              <p className="text-rose-800 font-semibold">
                Zaznaczono: {checkedItems.length} sposobów
              </p>
            </div>

            <button
              onClick={() => {
                alert('Świetnie! Teraz przekaż te słowa swojemu partnerowi. Powiedz mu/jej o każdym zaznaczonym punkcie.');
                setCurrentView('module');
              }}
              className="w-full bg-rose-500 text-white py-3 rounded-lg font-semibold hover:bg-rose-600 transition"
            >
              Zakończ ćwiczenie ✓
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Main Render
  return (
    <div className="font-sans">
      {currentView === 'onboarding' && <Onboarding />}
      {currentView === 'dashboard' && <Dashboard />}
      {currentView === 'checkin' && <DailyCheckIn />}
      {currentView === 'module' && <ModuleView />}
      {currentView === 'exercise' && <ExerciseView />}
    </div>
  );
};

export default EightDatesApp;