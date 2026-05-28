/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  Clock, 
  MapPin, 
  PhoneCall, 
  CheckCircle2, 
  X, 
  BadgeAlert, 
  CalendarDays, 
  Search, 
  Calendar, 
  HelpCircle,
  Truck,
  BookOpen,
  Info,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

// Subcomponents
import RecruitmentMap from './components/RecruitmentMap';
import WasteDictionary from './components/WasteDictionary';
import PickupBooking from './components/PickupBooking';
import DoorToDoorCalendar from './components/DoorToDoorCalendar';
import EcoGuide from './components/EcoGuide';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'dictionary' | 'calendar' | 'booking' | 'faq'>('home');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update clock every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Determine opening status for Isola Ecologica Nola
  // Lun, Mer, Ven, Sab: 08:00 - 14:00
  // Mar, Gio: 08:00 - 14:00 e 15:30 - 18:00
  // Dom: Chiuso
  const openingStatus = React.useMemo(() => {
    const day = currentTime.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
    const hour = currentTime.getHours();
    const min = currentTime.getMinutes();
    const timeValue = hour + min / 60; // 14:30 -> 14.5

    const timesMessage = {
      status: 'CHIUSO',
      color: 'bg-rose-500 text-rose-50 border-rose-600',
      badgeColor: 'bg-rose-500',
      closingText: 'Apertura prevista domani ore 08:00',
    };

    if (day === 0) {
      // Sunday
      timesMessage.status = 'CHIUSO';
      timesMessage.closingText = 'Domenica chiuso. Riapre lunedì alle 08:00';
    } else if (day === 2 || day === 4) {
      // Tuesday (2) or Thursday (4)
      const morningOpen = timeValue >= 8 && timeValue < 14;
      const afternoonOpen = timeValue >= 15.5 && timeValue < 18;

      if (morningOpen) {
        timesMessage.status = 'APERTO ORA';
        timesMessage.color = 'bg-[#4a6741] text-white border-emerald-700';
        timesMessage.badgeColor = 'bg-emerald-500';
        timesMessage.closingText = 'Fino alle 14:00 (Riapre 15:30)';
      } else if (afternoonOpen) {
        timesMessage.status = 'APERTO ORA';
        timesMessage.color = 'bg-[#4a6741] text-white border-emerald-700';
        timesMessage.badgeColor = 'bg-emerald-500';
        timesMessage.closingText = 'Fino alle 18:00';
      } else if (timeValue < 8) {
        timesMessage.status = 'CHIUSO';
        timesMessage.closingText = 'Apre stamattina alle ore 08:00';
      } else if (timeValue >= 14 && timeValue < 15.5) {
        timesMessage.status = 'CHIUSO TEMPORANEAMENTE';
        timesMessage.color = 'bg-amber-500 text-amber-50 border-amber-600';
        timesMessage.badgeColor = 'bg-amber-500 animate-pulse';
        timesMessage.closingText = 'Pausa pranzo. Riapre alle 15:30';
      } else {
        timesMessage.status = 'CHIUSO';
        timesMessage.closingText = 'Apre domani alle ore 08:00';
      }
    } else {
      // Monday (1), Wednesday (3), Friday (5), Saturday (6)
      const isOpen = timeValue >= 8 && timeValue < 14;
      if (isOpen) {
        timesMessage.status = 'APERTO ORA';
        timesMessage.color = 'bg-[#4a6741] text-white border-emerald-700';
        timesMessage.badgeColor = 'bg-emerald-500';
        timesMessage.closingText = 'Fino alle ore 14:00';
      } else if (timeValue < 8) {
        timesMessage.status = 'CHIUSO';
        timesMessage.closingText = 'Apre stamattina alle ore 08:00';
      } else {
        timesMessage.status = 'CHIUSO';
        timesMessage.closingText = 'Ora di chiusura superata. Apre domani alle 08:00';
      }
    }

    return timesMessage;
  }, [currentTime]);

  const currentDayName = currentTime.toLocaleDateString('it-IT', { weekday: 'long' });
  const currentFormattedTime = currentTime.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="w-full min-h-screen bg-[#f4f7f1] font-sans text-[#2d342a] flex flex-col selection:bg-natural-lightgreen selection:text-natural-darkgreen">
      
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md px-6 md:px-12 py-5 border-b border-[#d9e2d5] flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        {/* Brand logo */}
        <div className="flex items-center gap-3 self-start md:self-auto cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-11 h-11 bg-natural-green rounded-full flex items-center justify-center shadow-inner hover:scale-105 transition-transform duration-300">
            <Leaf className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-display font-bold tracking-tight text-natural-green flex items-center gap-1.5 leading-none">
              ISOLA ECOLOGICA NOLA
            </h1>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#2d342a]/60 mt-1">
              Portale Servizi di Raccolta • Velia Ambiente
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex flex-wrap justify-center gap-1.5 p-1 bg-natural-bg rounded-2xl border border-[#d9e2d5]/80 text-xs font-semibold w-full md:w-auto">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === 'home'
                ? 'bg-natural-green text-white shadow-xs'
                : 'text-natural-text hover:bg-[#d9e2d5]/50'
            }`}
          >
            Sede & Orari
          </button>
          
          <button
            onClick={() => setActiveTab('dictionary')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1 ${
              activeTab === 'dictionary'
                ? 'bg-natural-green text-white shadow-xs'
                : 'text-natural-text hover:bg-[#d9e2d5]/50'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            Dove Lo Butto?
          </button>

          <button
            onClick={() => setActiveTab('calendar')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1 ${
              activeTab === 'calendar'
                ? 'bg-natural-green text-white shadow-xs'
                : 'text-natural-text hover:bg-[#d9e2d5]/50'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            Porta a Porta
          </button>

          <button
            onClick={() => setActiveTab('booking')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1 ${
              activeTab === 'booking'
                ? 'bg-natural-green text-white shadow-xs'
                : 'text-natural-text hover:bg-[#d9e2d5]/50'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            Guida Ritiro
          </button>

          <button
            onClick={() => setActiveTab('faq')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1 ${
              activeTab === 'faq'
                ? 'bg-natural-green text-white shadow-xs'
                : 'text-natural-text hover:bg-[#d9e2d5]/50'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Guide & FAQ
          </button>
        </nav>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-12 py-8 space-y-8">
        
        {/* Dynamic Interactive Hero Banner */}
        <section className="bg-gradient-to-br from-natural-lightgreen/50 to-white rounded-[32px] p-8 md:p-12 border border-[#d9e2d5] relative overflow-hidden shadow-xs">
          {/* Animated decorative graphics */}
          <div className="absolute top-0 right-0 bottom-0 w-1/3 bg-natural-green opacity-5 flex items-center justify-center -translate-x-10 pointer-events-none select-none">
            <Leaf className="w-64 h-64 rotate-12" />
          </div>

          <div className="max-w-2xl relative z-10 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#d9e2d5] rounded-full text-xs font-bold text-natural-green">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              Servizi Ecologici Comune di Nola
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-bold text-natural-text leading-tight tracking-tight">
              Miglioriamo insieme la differenziata a Nola.
            </h2>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Il centro di raccolta comunale di <strong>Via Sarnella</strong> e la raccolta differenziata porta a porta aiutano a riciclare correttamente carta, plastica, vetro e rifiuti pericolosi o ingombranti.
            </p>

            {/* Status dynamic clock bars */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className={`px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xs border ${openingStatus.color}`}>
                <span className={`w-2.5 h-2.5 rounded-full ${openingStatus.badgeColor}`}></span>
                <span className="text-xs font-bold tracking-wider uppercase">{openingStatus.status}</span>
                <span className="text-xs tracking-tight font-medium border-l border-white/25 pl-2.5">
                  {openingStatus.closingText}
                </span>
              </div>

              <div className="bg-white/90 backdrop-blur-xs px-4 py-2.5 rounded-2xl border border-natural-lightgreen flex items-center gap-2 text-xs text-natural-text font-bold shadow-xs">
                <Clock className="w-4 h-4 text-natural-green" />
                <span>Nola: <span className="capitalize">{currentDayName}</span>, {currentFormattedTime}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Tab content renderer router */}
        <section className="space-y-8">
          {activeTab === 'home' && (
            <div className="space-y-8 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                
                {/* Opening detailed schedule */}
                <div className="md:col-span-4 bg-white p-8 rounded-[32px] border border-[#d9e2d5] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold tracking-widest text-natural-green uppercase block mb-2">Orari Completi</span>
                    <h3 className="text-xl font-display font-bold text-natural-text mb-4">Orari di Apertura Isola</h3>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-natural-text">Lunedì</span>
                          <span className="text-[10px] text-slate-400">Solo mattina</span>
                        </div>
                        <span className="font-mono font-bold text-sm bg-natural-bg px-2.5 py-1 rounded-xl text-natural-darkgreen">08:00 - 14:00</span>
                      </div>

                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-natural-text">Martedì</span>
                          <span className="text-[10px] text-emerald-700 font-bold">Rientro Pomeridiano</span>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="font-mono font-bold text-xs bg-natural-bg px-2 py-0.5 rounded-lg text-natural-darkgreen">08:00 - 14:00</span>
                          <span className="font-mono font-bold text-xs bg-natural-lightgreen/50 px-2 py-0.5 rounded-lg text-neutral-800">15:30 - 18:00</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-natural-text">Mercoledì</span>
                          <span className="text-[10px] text-slate-400">Solo mattina</span>
                        </div>
                        <span className="font-mono font-bold text-sm bg-natural-bg px-2.5 py-1 rounded-xl text-natural-darkgreen">08:00 - 14:00</span>
                      </div>

                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-natural-text">Giovedì</span>
                          <span className="text-[10px] text-emerald-700 font-bold">Rientro Pomeridiano</span>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="font-mono font-bold text-xs bg-natural-bg px-2 py-0.5 rounded-lg text-natural-darkgreen">08:00 - 14:00</span>
                          <span className="font-mono font-bold text-xs bg-natural-lightgreen/50 px-2 py-0.5 rounded-lg text-neutral-800">15:30 - 18:00</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-natural-text">Venerdì</span>
                          <span className="text-[10px] text-slate-400">Solo mattina</span>
                        </div>
                        <span className="font-mono font-bold text-sm bg-natural-bg px-2.5 py-1 rounded-xl text-natural-darkgreen">08:00 - 14:00</span>
                      </div>

                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm text-natural-text">Sabato</span>
                          <span className="text-[10px] text-slate-400">Presenza operatori</span>
                        </div>
                        <span className="font-mono font-bold text-sm bg-natural-bg px-2.5 py-1 rounded-xl text-natural-darkgreen">08:00 - 14:00</span>
                      </div>

                      <div className="flex justify-between items-center pb-1 text-rose-600 font-semibold">
                        <span className="text-sm">Domenica</span>
                        <span className="text-xs uppercase font-bold bg-rose-50 px-2.5 py-1 rounded-xl">Chiuso</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-normal italic bg-slate-50 p-3.5 rounded-xl">
                    * Si raccomanda di giungere almeno 15 minuti prima dell'ora di chiusura per consentire lo scarico dei materiali nei cassoni.
                  </div>
                </div>

                {/* Popular wastes visual summary */}
                <div className="md:col-span-5 bg-white p-8 rounded-[32px] border border-[#d9e2d5] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold tracking-widest text-natural-green uppercase block mb-2">Tipologie Rifiuti</span>
                    <h3 className="text-xl font-display font-bold text-natural-text mb-4">Cosa puoi conferire direttamente</h3>
                    
                    <div className="grid grid-cols-2 gap-3.5 text-xs text-slate-700">
                      <div className="flex items-center gap-2.5 p-3 bg-natural-bg rounded-2xl border border-[#d9e2d5]/65">
                        <span className="text-xl">📺</span>
                        <div>
                          <span className="font-semibold block">RAEE ed Elettronici</span>
                          <span className="text-[9px] opacity-70">R1, R2, R3, R4, R5</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 p-3 bg-natural-bg rounded-2xl border border-[#d9e2d5]/65">
                        <span className="text-xl">🛋️</span>
                        <div>
                          <span className="font-semibold block">Ingombranti</span>
                          <span className="text-[9px] opacity-70">Mobili, Materassi</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 p-3 bg-natural-bg rounded-2xl border border-[#d9e2d5]/65">
                        <span className="text-xl">🛢️</span>
                        <div>
                          <span className="font-semibold block">Oli esausti vegetali</span>
                          <span className="text-[9px] opacity-70">Uso cucina</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 p-3 bg-natural-bg rounded-2xl border border-[#d9e2d5]/65">
                        <span className="text-xl">🔋</span>
                        <div>
                          <span className="font-semibold block">Batterie e accumulatori</span>
                          <span className="text-[9px] opacity-70">Auto e domestiche</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 p-3 bg-natural-bg rounded-2xl border border-[#d9e2d5]/65">
                        <span className="text-xl">💡</span>
                        <div>
                          <span className="font-semibold block">Neon e Lampadine</span>
                          <span className="text-[9px] opacity-70">Lampade scarica</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 p-3 bg-natural-bg rounded-2xl border border-[#d9e2d5]/65">
                        <span className="text-xl">🧪</span>
                        <div>
                          <span className="font-semibold block">Vernici, Solventi, T&F</span>
                          <span className="text-[9px] opacity-70">Rifiuti Urbani Pericolosi</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      onClick={() => setActiveTab('dictionary')}
                      className="w-full py-3 bg-natural-green hover:bg-natural-darkgreen text-white text-xs font-bold tracking-widest uppercase rounded-2xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>Vedi Tutti i 100+ Rifiuti Consentiti</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Local operators contact references */}
                <div className="md:col-span-3 bg-natural-green text-white p-8 rounded-[32px] shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-xs font-bold tracking-widest uppercase opacity-75 block">Contatti Diretti</span>
                    <h3 className="text-xl font-display font-semibold">Uffici & Gestore</h3>
                    
                    <p className="text-xs opacity-90 leading-relaxed">
                      La raccolta differenziata e la gestione ordinaria dell'isola ecologica a Nola sono effettuate dalla società <strong>Velia Ambiente s.r.l.</strong> su mandato del Comune di Nola.
                    </p>

                    <div className="space-y-3 pt-3">
                      <div className="flex items-center gap-2.5 text-xs">
                        <PhoneCall className="w-4 h-4 text-natural-lightgreen shrink-0 animate-pulse" />
                        <div>
                          <span className="opacity-70 text-[9px] block">NUMERO VERDE GRATUITO</span>
                          <a href="tel:800189022" className="font-bold text-sm tracking-wide">800.189.022</a>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 text-xs">
                        <Info className="w-4 h-4 text-natural-lightgreen shrink-0" />
                        <div>
                          <span className="opacity-70 text-[9px] block">CONTATTO EMAIL</span>
                          <span className="font-semibold">info@veliaambiente.it</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <span className="text-[10px] opacity-65 uppercase block">POLIZIA LOCALE NOLA</span>
                    <span className="font-mono font-bold text-xs block">Tel. 081.8239014</span>
                    <span className="text-[9px] opacity-50 block leading-tight">Per segnalazioni abusi e sversamenti illegali.</span>
                  </div>
                </div>

              </div>

              {/* Map & localization directions component */}
              <RecruitmentMap />
            </div>
          )}

          {activeTab === 'dictionary' && (
            <div className="animate-fade-in">
              <WasteDictionary />
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="animate-fade-in">
              <DoorToDoorCalendar />
            </div>
          )}

          {activeTab === 'booking' && (
            <div className="animate-fade-in">
              <PickupBooking />
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="animate-fade-in">
              <EcoGuide />
            </div>
          )}
        </section>

        {/* Helpful stats & local benefits quick strip bar */}
        <section className="bg-white rounded-[24px] p-6 border border-[#d9e2d5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          <div className="flex items-center gap-3 border-r border-slate-100 last:border-0 pr-4">
            <span className="text-3xl">🗑️</span>
            <div>
              <span className="font-bold text-natural-text text-sm block">Utenze Domestiche</span>
              <span className="text-xs text-slate-500">Conferimento gratuito con tessera sanitaria</span>
            </div>
          </div>
          <div className="flex items-center gap-3 border-r border-slate-100 last:border-0 pr-4">
            <span className="text-3xl">🏬</span>
            <div>
              <span className="font-bold text-natural-text text-sm block">Utenze Non Domestiche</span>
              <span className="text-xs text-slate-500">Regolamentato per codici CER autorizzati</span>
            </div>
          </div>
          <div className="flex items-center gap-3 border-r border-slate-100 last:border-0 pr-4">
            <span className="text-3xl">🌲</span>
            <div>
              <span className="font-bold text-natural-text text-sm block">Tutela della Campagna</span>
              <span className="text-xs text-slate-500">Preserviamo i Gigli e il territorio</span>
            </div>
          </div>
          <div className="flex items-center gap-3 pr-4">
            <span className="text-3xl">💶</span>
            <div>
              <span className="font-bold text-natural-text text-sm block">Sconti in Bolletta TARI</span>
              <span className="text-xs text-slate-500">Agevolazioni pesatura iscritti TARI</span>
            </div>
          </div>
        </section>

      </main>

      {/* Structured compliant Footer */}
      <footer className="mt-auto bg-white border-t border-[#d9e2d5] py-8 px-6 md:px-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
            <span className="font-display font-bold text-natural-green tracking-wider uppercase">
              ISOLA ECOLOGICA DI NOLA (CAMER)
            </span>
            <span className="text-[10px] text-slate-400">
              Sito web informativo indipendente ad uso del cittadino per la promozione del corretto riciclo urbano.
            </span>
            <span className="text-[10px] text-slate-400">
              In collaborazione con il Comune di Nola & Velia Ambiente.
            </span>
          </div>

          <div className="flex flex-wrap gap-6 text-[10px] uppercase tracking-wider font-bold text-[#2d342a]/70">
            <button onClick={() => { setActiveTab('home'); window.scrollTo(0,0); }} className="hover:text-natural-green transition-colors">Orari Sarnella</button>
            <button onClick={() => { setActiveTab('dictionary'); window.scrollTo(0,0); }} className="hover:text-natural-green transition-colors">Dove Lo Butto</button>
            <button onClick={() => { setActiveTab('calendar'); window.scrollTo(0,0); }} className="hover:text-natural-green transition-colors">Porta a Porta</button>
            <button onClick={() => { setActiveTab('booking'); window.scrollTo(0,0); }} className="hover:text-natural-green transition-colors">Guida Ritiro</button>
          </div>

          <div className="flex flex-col items-center md:items-end text-[10px] text-slate-400">
            <span>© {new Date().getFullYear()} Comune di Nola • Velia Ambiente S.r.l.</span>
            <span>Ufficio Ecologia ed Ambiente • P.IVA 01221521213</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
