/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, BellRing, Clock, AlertCircle, Sparkles, Check } from 'lucide-react';
import { DAILY_CALENDAR } from '../data';

export default function DoorToDoorCalendar() {
  const [activeDayIdx, setActiveDayIdx] = useState<number>(() => {
    // Default to current day of the week (0 = Sun, 1 = Mon ... 6 = Sat)
    // In our list DAILY_CALENDAR corresponds to:
    // index 0: Lunedì, 1: Martedì, 2: Mercoledì, 3: Giovedì, 4: Venerdì, 5: Sabato, 6: Domenica.
    const currentDayOfWeek = new Date().getDay(); // 0 is Sunday, 1 is Monday ... etc.
    if (currentDayOfWeek === 0) return 6; // Sunday
    return currentDayOfWeek - 1; // Monday -> 0, Tuesday -> 1, etc.
  });

  const activeDay = DAILY_CALENDAR[activeDayIdx];

  return (
    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-[#d9e2d5] flex flex-col gap-8">
      {/* Tab Header wrapper */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-natural-green uppercase block mb-1">Porta a Porta Nola Centro</span>
          <h3 className="text-2xl font-display font-bold text-natural-text">Calendario Settimanale Raccolta</h3>
          <p className="text-slate-500 text-sm mt-1">
            Esposizione consentita esclusivamente dalle <strong className="text-natural-green">ore 20:00 alle ore 24:00</strong> del giorno precedente indicato.
          </p>
        </div>

        {/* Static guidelines notice badge */}
        <div className="px-4 py-2 bg-natural-bg border border-[#d9e2d5] rounded-2xl flex items-center gap-2 text-xs font-bold text-natural-text shrink-0">
          <Clock className="w-4 h-4 text-natural-green" />
          <span>Orari: 20:00 - 24:00</span>
        </div>
      </div>

      {/* Weekday select slider rail */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {DAILY_CALENDAR.map((day, idx) => {
          const isSelected = activeDayIdx === idx;
          const isTodayNum = new Date().getDay();
          const mappedTodayNum = isTodayNum === 0 ? 6 : isTodayNum - 1;
          const isTodayReal = idx === mappedTodayNum;

          return (
            <button
              key={day.dayName}
              onClick={() => setActiveDayIdx(idx)}
              className={`px-5 py-3.5 rounded-2xl font-semibold text-sm transition-all flex flex-col items-center gap-1.5 shrink-0 min-w-[95px] border ${
                isSelected
                  ? 'bg-natural-green text-white border-natural-green shadow-md scale-102'
                  : 'bg-slate-50 text-slate-700 border-slate-100 hover:bg-slate-100/60'
              }`}
            >
              <span className="text-xs uppercase opacity-75">{day.dayName.substring(0, 3)}</span>
              <span className="font-display font-bold text-base">{day.dayName}</span>
              {isTodayReal && (
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider ${
                  isSelected ? 'bg-white text-natural-green' : 'bg-orange-100 text-orange-700'
                }`}>
                  OGGI
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Day Content representation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Waste Card categories */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-natural-bg/40 p-5 rounded-[24px] border border-[#d9e2d5] flex items-center gap-2">
            <Clock className="w-4 h-4 text-natural-green" />
            <span className="text-xs text-natural-text font-medium">
              Calendario aggiornato in conformità con l'ordinanza sindacale vigente nel Comune di Nola.
            </span>
          </div>

          <div className="space-y-4">
            {activeDay.wasteTypes.map((waste, wIdx) => (
              <div
                key={wIdx}
                className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row gap-5 items-start"
              >
                {/* Visual marker color block */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${waste.color}`}>
                  {waste.icon}
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display font-bold text-lg text-natural-text">{waste.name}</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold bg-gray-100 px-2 py-0.5 rounded text-gray-600">
                      Utenze Domestiche
                    </span>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {waste.description}
                  </p>

                  <div className="p-3 bg-slate-50 rounded-xl border border-gray-100 flex items-start gap-2.5 text-xs text-slate-700">
                    <AlertCircle className="w-4 h-4 text-natural-green shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-natural-text">Regola d'esposizione:</strong> {waste.actionRules}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Key rules regarding Porta a Porta bags and instructions */}
        <div className="lg:col-span-5 bg-natural-bg/50 p-6 rounded-[32px] border border-[#d9e2d5] flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold tracking-widest text-natural-green uppercase block mb-1">Come differenziare</span>
            <h4 className="text-lg font-display font-bold text-natural-text mb-4">Le Regole d'Oro di Nola</h4>

            <ul className="space-y-4 text-xs text-natural-text/90">
              <li className="flex gap-2.5">
                <span className="w-5 h-5 bg-natural-green/20 rounded-full flex items-center justify-center text-natural-green shrink-0 text-[10px] font-bold">1</span>
                <div>
                  <strong className="text-natural-text">Niente Sacchi Neri:</strong> È severamente vietato l'utilizzo di sacchi neri opachi. Gli operatori non ritireranno rifiuti non ispezionabili visivamente.
                </div>
              </li>
              <li className="flex gap-2.5">
                <span className="w-5 h-5 bg-natural-green/20 rounded-full flex items-center justify-center text-natural-green shrink-0 text-[10px] font-bold">2</span>
                <div>
                  <strong className="text-natural-text">Mastelli Rigidi:</strong> Vetro, Carta e Organico vanno inseriti all'interno dei mastelli rigidi colorati per preservare il decoro urbano dai randagi del territorio.
                </div>
              </li>
              <li className="flex gap-2.5">
                <span className="w-5 h-5 bg-natural-green/20 rounded-full flex items-center justify-center text-natural-green shrink-0 text-[10px] font-bold">3</span>
                <div>
                  <strong className="text-natural-text">Pannoloni Neonati/Ordinari:</strong> Per i nuclei familiari aventi neonati o anziani allettati è predisposto un sacco rosso speciale raccolto anche di giovedì/sabato. Richiedi l'attivazione all'isola ecologica.
                </div>
              </li>
              <li className="flex gap-2.5">
                <span className="w-5 h-5 bg-natural-green/20 rounded-full flex items-center justify-center text-natural-green shrink-0 text-[10px] font-bold">4</span>
                <div>
                  <strong className="text-natural-text">Sfalci e Giardinaggio:</strong> I residui di potature devono essere legati in fascine e non inseriti nei sacchi. Max 2 fascine esposte per utenza, preferibile il trasporto in Via Sarnella.
                </div>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-[#d9e2d5] flex justify-between items-center bg-white p-4 rounded-2xl border border-[#d9e2d5]/80">
            <div className="flex items-center gap-2">
              <Sparkles className="text-emerald-600 w-4 h-4" />
              <div className="text-[10px]">
                <span className="font-bold text-neutral-800 block">Riduzione TARI Compostiera</span>
                <span className="text-slate-500">Se fai compostaggio domestico ottieni il 10% di sconto.</span>
              </div>
            </div>
            <a href="#guide" className="px-3 py-1 bg-natural-green hover:bg-natural-darkgreen text-white rounded-lg text-[10px] font-bold tracking-wider uppercase transition-colors shrink-0">
              Info
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
