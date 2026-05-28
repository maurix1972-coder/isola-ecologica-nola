/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Leaf, Award, Recycle, Scale, BookOpen } from 'lucide-react';
import { FAQ_LIST } from '../data';

export default function EcoGuide() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div id="guide" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Column Left: FAQ Accordion list */}
      <div className="lg:col-span-7 bg-white p-8 rounded-[32px] shadow-sm border border-[#d9e2d5] space-y-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-natural-green uppercase block mb-1">Domande Frequenti</span>
          <h3 className="text-2xl font-display font-bold text-natural-text">FAQ del Cittadino Nolano</h3>
          <p className="text-slate-500 text-sm mt-1">
            Tutto ciò che c'è da sapere per dissolvere dubbi ricorrenti sulla gestione dei rifiuti a Nola.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_LIST.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#d9e2d5]/80 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-5 py-4 bg-slate-50/50 hover:bg-slate-50 text-left flex justify-between items-center gap-4 transition-colors focus:outline-none"
                >
                  <span className="font-semibold text-sm text-natural-text leading-tight">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-natural-green shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="px-5 py-4 bg-white border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Column Right: Informational cards, statistics, benefits of recycling */}
      <div className="lg:col-span-5 bg-natural-green text-white p-8 rounded-[32px] shadow-lg flex flex-col justify-between space-y-8">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase opacity-75 block mb-1">Impegno Civico</span>
          <h3 className="text-2xl font-display font-bold leading-tight mb-4">Nola verso Rifiuti Zero</h3>
          <p className="text-xs opacity-85 leading-relaxed">
            Grazie al tuo sforzo quotidiano, la raccolta differenziata nel Comune di Nola ha superato la soglia critica del <strong>63%</strong>. Continuiamo insieme a preservare la splendida Area Nolana riducendo il conferimento indifferenziato per un futuro più sano.
          </p>
        </div>

        {/* Benefits bento list */}
        <div className="space-y-4">
          <div className="flex items-start gap-3 bg-white/10 p-4 rounded-2xl border border-white/10">
            <Leaf className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold block mb-0.5">Compostaggio Domestico</span>
              <span className="text-[11px] opacity-80 leading-normal block">
                Richiedi la compostiera gratuita in Via Sarnella per compostare i tuoi scarti e ottieni una riduzione del 10% sulla quota variabile TARI.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white/10 p-4 rounded-2xl border border-white/10">
            <Award className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold block mb-0.5">Premialità Isola Ecologica</span>
              <span className="text-[11px] opacity-80 leading-normal block">
                Pesando i tuoi imballaggi (vetro, plastica, carta) all'Isola Ecologica, accumuli punti per ricevere sconti fiscali direttamente sulla tassa comunale.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white/10 p-4 rounded-2xl border border-white/10">
            <Recycle className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold block mb-0.5">Secondo Ciclo della Materia</span>
              <span className="text-[11px] opacity-80 leading-normal block">
                Gli oli esausti ritirati vengono rigenerati in biodiesel ed imballaggi speciali, impedendo che inquinino le falde acquifere con gravi danni.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom text rules TARI */}
        <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-[10px] opacity-75">
          <Scale className="w-4 h-4" />
          <span>Gestore autorizzato per il territorio di Nola: Velia Ambiente s.r.l. - Comune di Nola</span>
        </div>
      </div>
    </div>
  );
}
