import React, { useState } from 'react';
import { Heart, CheckCircle, Star, Users, TrendingUp, Lock, MessageCircle, Sparkles, Award, ArrowRight, Menu, X, Play } from 'lucide-react';

const LandingPage = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [email, setEmail] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('premium');

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setShowMenu(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Heart className="w-8 h-8 text-rose-500" />
              <span className="text-2xl font-bold text-gray-800">Mapy Bliskości</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-gray-600 hover:text-gray-800 transition">
                Funkcje
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-gray-600 hover:text-gray-800 transition">
                Jak działa
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-gray-600 hover:text-gray-800 transition">
                Cennik
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-600 hover:text-gray-800 transition">
                FAQ
              </button>
              <button 
                onClick={() => scrollToSection('cta')}
                className="bg-rose-500 text-white px-6 py-2 rounded-lg hover:bg-rose-600 transition font-semibold"
              >
                Rozpocznij za darmo
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden"
            >
              {showMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {showMenu && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left text-gray-600 hover:text-gray-800 py-2">
                Funkcje
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left text-gray-600 hover:text-gray-800 py-2">
                Jak działa
              </button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-left text-gray-600 hover:text-gray-800 py-2">
                Cennik
              </button>
              <button onClick={() => scrollToSection('faq')} className="block w-full text-left text-gray-600 hover:text-gray-800 py-2">
                FAQ
              </button>
              <button 
                onClick={() => scrollToSection('cta')}
                className="w-full bg-rose-500 text-white px-6 py-2 rounded-lg hover:bg-rose-600 transition font-semibold"
              >
                Rozpocznij za darmo
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-rose-50 via-pink-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-rose-100 text-rose-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                ✨ Oparte na badaniach Johna Gottmana
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Zamień miłość w <span className="text-rose-500">umiejętność</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Przewodnik po 8 kluczowych obszarach relacji. Aplikacja stworzona na podstawie 40 lat badań nad szczęśliwymi związkami.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onClick={() => scrollToSection('cta')}
                  className="bg-rose-500 text-white px-8 py-4 rounded-xl hover:bg-rose-600 transition font-semibold text-lg flex items-center justify-center"
                >
                  Rozpocznij za darmo <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl hover:border-gray-400 transition font-semibold text-lg flex items-center justify-center">
                  <Play className="mr-2 w-5 h-5" /> Zobacz demo
                </button>
              </div>
              <div className="flex items-center space-x-8">
                <div className="flex items-center">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 border-2 border-white" />
                    ))}
                  </div>
                  <span className="ml-3 text-sm text-gray-600">
                    <strong className="text-gray-900">1,247+</strong> par korzysta
                  </span>
                </div>
                <div className="flex items-center">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">4.9/5</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition duration-500">
                <div className="flex items-center mb-6">
                  <Heart className="w-8 h-8 text-rose-500 mr-3" />
                  <div>
                    <div className="font-bold text-gray-800">Anna & Michał</div>
                    <div className="text-sm text-gray-600">Razem od 3 lat</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                    <span className="text-gray-700">Ukończone moduły</span>
                    <span className="font-bold text-rose-500">6/8</span>
                  </div>
                  <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                    <span className="text-gray-700">Poziom zaufania</span>
                    <span className="font-bold text-green-500">9/10</span>
                  </div>
                  <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                    <span className="text-gray-700">Seria randek</span>
                    <span className="font-bold text-blue-500">12 tyg.</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-600">
                    <Award className="w-5 h-5 text-yellow-500 mr-2" />
                    <span>Odblokowano 8 odznak</span>
                  </div>
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                🏆 Mistrz Komunikacji
              </div>
              <div className="absolute -bottom-4 -left-4 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                🔥 Seria 7 dni
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Czy to brzmi znajomo?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Większość par ma te same problemy, ale nie wie jak o nich rozmawiać
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">😔</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Powtarzające się kłótnie
              </h3>
              <p className="text-gray-600">
                Te same konflikty wracają w kółko, bez rozwiązania
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Brak czasu dla siebie
              </h3>
              <p className="text-gray-600">
                Praca i telefony zajmują więcej czasu niż wasza relacja
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">💔</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Słabnąca bliskość
              </h3>
              <p className="text-gray-600">
                Czujecie się bardziej jak współlokatorzy niż partnerzy
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-12 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">
              Dobra wiadomość: To można naprawić! 🎉
            </h3>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Mapy Bliskości to sprawdzony system oparty na 40 latach badań prof. Johna Gottmana nad 3000+ par. Nie potrzebujesz terapii - potrzebujesz struktury.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Wszystko czego potrzebujecie
            </h2>
            <p className="text-xl text-gray-600">
              Kompleksowy system wspierania waszej relacji
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                8 Kluczowych Modułów
              </h3>
              <p className="text-gray-600">
                Zaufanie, Konflikty, Seks, Pieniądze, Rodzina, Zabawa, Rozwój, Marzenia
              </p>
            </div>

            <div className="p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                32 Gotowe Ćwiczenia
              </h3>
              <p className="text-gray-600">
                Konkretne zadania do wykonania podczas randek lub w domu
              </p>
            </div>

            <div className="p-6">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Daily Check-ins
              </h3>
              <p className="text-gray-600">
                Poranne i wieczorne rytuały połączenia (2 minuty dziennie)
              </p>
            </div>

            <div className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Tracking Postępów
              </h3>
              <p className="text-gray-600">
                Wykresy, statystyki i widoczny rozwój waszej relacji
              </p>
            </div>

            <div className="p-6">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Interaktywne Narzędzia
              </h3>
              <p className="text-gray-600">
                Trust Thermometer, Bid Tracker, Kiss Challenge i więcej
              </p>
            </div>

            <div className="p-6">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                System Gamifikacji
              </h3>
              <p className="text-gray-600">
                12 odznak, serie, punkty - motywacja na każdym kroku
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Jak to działa?
            </h2>
            <p className="text-xl text-gray-600">
              Prosty 4-krokowy proces do szczęśliwszej relacji
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Onboarding
              </h3>
              <p className="text-gray-600">
                5 minut: Poznajemy waszą relację i największe wyzwania
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Wybór Modułu
              </h3>
              <p className="text-gray-600">
                AI sugeruje kolejność modułów na podstawie waszych potrzeb
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Randka
              </h3>
              <p className="text-gray-600">
                2-3 godziny: Teoria + ćwiczenia podczas waszej randki
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Daily Practice
              </h3>
              <p className="text-gray-600">
                5 min/dzień: Check-iny i narzędzia utrzymujące postępy
              </p>
            </div>
          </div>

          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Gotowi na pierwszą randkę?
                </h3>
                <p className="text-gray-600">
                  Moduł 1: Zaufanie i Zaangażowanie czeka na was
                </p>
              </div>
              <button 
                onClick={() => scrollToSection('cta')}
                className="bg-rose-500 text-white px-8 py-4 rounded-xl hover:bg-rose-600 transition font-semibold"
              >
                Rozpocznij teraz →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Co mówią inne pary?
            </h2>
            <p className="text-xl text-gray-600">
              Ponad 1,200 par zaufało systemowi 8 Randek
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Po 5 latach małżeństwa wpadliśmy w rutynę. Mapy Bliskości przypomniało nam, dlaczego się w sobie zakochaliśmy. Teraz mamy cotygodniową randkę i czujemy się jak na początku!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full mr-3" />
                <div>
                  <div className="font-semibold text-gray-800">Kasia & Tomek</div>
                  <div className="text-sm text-gray-600">Warszawa</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Byliśmy sceptyczni, ale ćwiczenie 'Mapa Wyzwalaczy' zmieniło wszystko. Po raz pierwszy zrozumieliśmy, skąd biorą się nasze kłótnie. To działa!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full mr-3" />
                <div>
                  <div className="font-semibold text-gray-800">Ania & Michał</div>
                  <div className="text-sm text-gray-600">Kraków</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Najlepsza inwestycja w naszą relację. Lepsze niż terapia, bo możemy robić to w swoim tempie. Ukończyliśmy już 6 modułów i nasza komunikacja jest niesamowita."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-400 rounded-full mr-3" />
                <div>
                  <div className="font-semibold text-gray-800">Magda & Paweł</div>
                  <div className="text-sm text-gray-600">Wrocław</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-8 bg-gray-50 px-8 py-6 rounded-xl">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">4.9/5</div>
                <div className="text-sm text-gray-600">Średnia ocena</div>
              </div>
              <div className="h-12 w-px bg-gray-300" />
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">1,247</div>
                <div className="text-sm text-gray-600">Aktywnych par</div>
              </div>
              <div className="h-12 w-px bg-gray-300" />
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">92%</div>
                <div className="text-sm text-gray-600">Zadowolonych</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Prosty, przejrzysty cennik
            </h2>
            <p className="text-xl text-gray-600">
              Bez ukrytych opłat. Anuluj kiedy chcesz.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Starter</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">0 zł</div>
                <p className="text-gray-600">Na zawsze darmowy</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span className="text-gray-700">Moduł 1: Zaufanie</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span className="text-gray-700">Daily Check-ins</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span className="text-gray-700">Podstawowe statystyki</span>
                </li>
              </ul>
              <button 
                onClick={() => scrollToSection('cta')}
                className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl hover:border-gray-400 transition font-semibold"
              >
                Rozpocznij za darmo
              </button>
            </div>

            {/* Premium */}
            <div className="bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl p-8 shadow-xl transform scale-105 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-semibold">
                Najpopularniejszy
              </div>
              <div className="text-center mb-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Premium</h3>
                <div className="text-4xl font-bold mb-2">39 zł</div>
                <p className="opacity-90">miesięcznie</p>
              </div>
              <ul className="space-y-3 mb-8 text-white">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-2 mt-0.5" />
                  <span>Wszystkie 8 modułów</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-2 mt-0.5" />
                  <span>32 ćwiczenia</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-2 mt-0.5" />
                  <span>Wszystkie narzędzia</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-2 mt-0.5" />
                  <span>Zaawansowane statystyki</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-2 mt-0.5" />
                  <span>Eksport/Import danych</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-2 mt-0.5" />
                  <span>Crisis Mode</span>
                </li>
              </ul>
              <button 
                onClick={() => scrollToSection('cta')}
                className="w-full bg-white text-rose-500 py-3 rounded-xl hover:bg-gray-50 transition font-semibold"
              >
                Wybierz Premium
              </button>
            </div>

            {/* Couples Bundle */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Terapia+</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">199 zł</div>
                <p className="text-gray-600">jednorazowo</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span className="text-gray-700">Wszystko z Premium</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span className="text-gray-700">3 sesje z terapeutą</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span className="text-gray-700">Plan działania</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                  <span className="text-gray-700">Priorytetowe wsparcie</span>
                </li>
              </ul>
              <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl hover:border-gray-400 transition font-semibold">
                Skontaktuj się
              </button>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600">
              💳 30 dni gwarancji zwrotu pieniędzy. Bez pytań.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Najczęściej zadawane pytania
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "Czy to zastąpi terapię par?",
                a: "Mapy Bliskości to wspaniałe narzędzie profilaktyczne i rozwojowe, ale nie zastępuje profesjonalnej terapii w przypadku poważnych problemów. Jeśli jesteście w kryzysie, Crisis Mode wskaże wam odpowiednią pomoc."
              },
              {
                q: "Ile czasu to zajmuje?",
                a: "Każdy moduł to 2-3h podczas randki + 5 min/dzień na daily check-iny. Możecie iść w swoim tempie - niektóre pary robią 1 moduł/tydzień, inne 1/miesiąc."
              },
              {
                q: "Co jeśli partner nie chce uczestniczyć?",
                a: "Możesz zacząć sam/a! Wiele osób przekonało partnerów pokazując pierwsze efekty. Niektóre ćwiczenia można też robić indywidualnie."
              },
              {
                q: "Czy to działa dla par w każdym wieku?",
                a: "Tak! System Gottmana działa dla par w każdej fazie - od randkujących po małżeństwa 30-letnie. Moduły są uniwersalne."
              },
              {
                q: "Czy moje dane są bezpieczne?",
                a: "Absolutnie. Wszystkie dane są szyfrowane. Możesz też korzystać z wersji offline z eksportem/importem danych lokalnie."
              },
              {
                q: "Mogę anulować w każdej chwili?",
                a: "Tak, bez żadnych pytań. Anuluj kiedy chcesz przez ustawienia konta."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.q}
                </h3>
                <p className="text-gray-600">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="py-20 px-4 bg-gradient-to-r from-rose-500 to-pink-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Gotowi na lepszą relację?
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Ponad 1,200 par już zaczęło. Dołącz do nich dzisiaj.
          </p>
          
          <div className="bg-white rounded-2xl p-8 max-w-md mx-auto">
            <div className="mb-6">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Twój email"
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-rose-500 focus:outline-none text-gray-900"
              />
            </div>
            <button className="w-full bg-rose-500 text-white py-4 rounded-xl hover:bg-rose-600 transition font-semibold text-lg">
              Rozpocznij za darmo →
            </button>
            <p className="text-sm text-gray-600 mt-4">
              ✓ Nie wymagamy karty kredytowej<br/>
              ✓ Moduł 1 na zawsze darmowy
            </p>
          </div>

          <div className="mt-12 flex items-center justify-center space-x-8 text-sm opacity-90">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>30 dni zwrotu</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Bez zobowiązań</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Anuluj kiedy chcesz</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-6 h-6 text-rose-500" />
                <span className="text-xl font-bold">Mapy Bliskości</span>
              </div>
              <p className="text-gray-400 text-sm">
                Aplikacja oparta na badaniach Johna Gottmana. Zmieniamy miłość w umiejętność.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produkt</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Funkcje</a></li>
                <li><a href="#" className="hover:text-white transition">Cennik</a></li>
                <li><a href="#" className="hover:text-white transition">Demo</a></li>
                <li><a href="#" className="hover:text-white transition">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Wsparcie</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition">Pomoc</a></li>
                <li><a href="#" className="hover:text-white transition">Kontakt</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Firma</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">O nas</a></li>
                <li><a href="#" className="hover:text-white transition">Regulamin</a></li>
                <li><a href="#" className="hover:text-white transition">Prywatność</a></li>
                <li><a href="#" className="hover:text-white transition">Kariera</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Mapy Bliskości. Wszystkie prawa zastrzeżone.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;