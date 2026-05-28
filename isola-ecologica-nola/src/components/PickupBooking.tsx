/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PhoneCall, Mail, Info, AlertTriangle, CheckCircle2, Truck, ListCollapse } from 'lucide-react';
import { BOOKING_ITEMS } from '../data';

export default function PickupBooking() {
  const maxPointsAllowed = 20;

  return (
    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-[#d9e2d5] space-y-8">
      {/* Header Info */}
      <div className="border-b border-gray-100 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-bold tracking-widest text-natural-green uppercase block mb-1">Guida ai Servizi Ecologici</span>
          <h3 className="text-2xl font-display font-bold text-natural-text">Ritiro Ingombranti a Domicilio</h3>
          <p className="text-slate-500 text-sm mt-1">
            Scopri come richiedere il prelievo gratuito di mobili e grandi elettrodomestici a Nola.
          </p>
        </div>
        <div className="px-4 py-2 bg-natural-bg border border-[#d9e2d5] rounded-2xl flex items-center gap-2 text-xs font-bold text-natural-text">
          <Truck className="w-4 h-4 text-natural-green" />
          <span>Servizio Gratuito per i Cittadini</span>
        </div>
      </div>

      {/* Grid: Instructions vs Contact channels info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Official Direct Channels */}
        <div className="lg:col-span-5 bg-natural-bg/50 p-6 rounded-[24px] border border-[#d9e2d5] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-[#2d342a]/60 uppercase block">Canali Ufficiali di Contatto</span>
            <h4 className="text-lg font-display font-bold text-natural-text">Come Prenotare il Servizio</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Il servizio di ritiro a domicilio dei rifiuti ingombranti e dei RAEE (computer, TV, grandi elettrodomestici) è gestito da <strong>Velia Ambiente</strong>. È possibile prenotare un appuntamento tramite i seguenti recapiti:
            </p>

            <div className="space-y-4 pt-2">
              {/* Telephone box */}
              <div className="bg-white p-4 rounded-xl border border-[#d9e2d5] shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-natural-green/10 text-natural-green flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Numero Verde Libero</span>
                  <a href="tel:800189022" className="text-base font-bold text-natural-text hover:text-natural-green tracking-wide">
                    800.189.022
                  </a>
                  <span className="text-[9px] text-slate-400 block italic leading-none mt-0.5">Attivo da fisso e cellulare</span>
                </div>
              </div>

              {/* Email box */}
              <div className="bg-white p-4 rounded-xl border border-[#d9e2d5] shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-natural-green/10 text-natural-green flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Invia un'email</span>
                  <a href="mailto:info@veliaambiente.it" className="text-sm font-bold text-natural-text hover:text-natural-green">
                    info@veliaambiente.it
                  </a>
                  <span className="text-[9px] text-slate-400 block italic leading-none mt-0.5">Includi indirizzo e oggetti</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white rounded-xl border border-[#d9e2d5]/60 text-xs text-slate-500 leading-relaxed space-y-1">
            <span className="font-bold text-natural-text block">Informazioni utili da fornire:</span>
            <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
              <li>Nome e Cognome dell'intestatario TARI</li>
              <li>Codice Fiscale o indirizzo esatto a Nola</li>
              <li>Tipologia ed elenco sintetico degli oggetti</li>
              <li>Numero telefonico valido per la ditta</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Bulky waste points index grid */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h4 className="font-bold text-natural-text text-base mb-2 flex items-center gap-2">
              <ListCollapse className="w-5 h-5 text-natural-green" />
              Indice di Peso-Volume per Singolo Ritiro
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Per garantire l'efficienza logistica dei furgoni di raccolta, ciascun utente può richiedere oggetti fino ad un valore complessivo di <strong>{maxPointsAllowed} punti volume</strong> per ciascun intervento periodico.
            </p>

            {/* Grid of items showing volume values as information reference */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BOOKING_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-xl shrink-0">{item.icon}</span>
                    <div>
                      <span className="font-bold text-natural-text block">{item.name}</span>
                      <span className="text-[9px] text-slate-400 uppercase font-semibold">Consorzio filiera RAEE/Ingombranti</span>
                    </div>
                  </div>

                  <span className="bg-natural-green/10 text-natural-green text-[10px] font-bold px-2 py-1 rounded-lg">
                    {item.volumePoints} {item.volumePoints === 1 ? 'Punto' : 'Punti'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Rules Notice */}
      <div className="p-5 bg-[#fafcf7] border border-[#d9e2d5] rounded-2xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex gap-3 items-start">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-600 leading-relaxed">
            <strong className="text-natural-text">Regolamento d'Esposizione:</strong> Una volta concordato l'appuntamento telefonico od elettronico con l'ufficio ecologia, i rifiuti contrassegnati devono essere collocati in strada sul piano marciapiede davanti al proprio civico <strong>esclusivamente la sera precedente</strong> alla giornata concordata per il prelievo.
          </div>
        </div>
      </div>

      {/* Alternative Solution */}
      <div className="bg-natural-bg/40 p-5 rounded-2xl border border-[#d9e2d5] flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-natural-green text-white flex items-center justify-center shrink-0">
          <Info className="w-5 h-5" />
        </div>
        <div className="text-xs text-slate-600 leading-normal">
          <strong className="text-natural-text block mb-0.5">Stanco di attendere il ritiro ordinario?</strong>
          Se disponi di un mezzo adatto al trasporto, puoi conferire direttamente questi materiali (elettrodomestici, mobili, legname, materassi) presso l'<strong>Isola Ecologica del Comune di Nola in Via Sarnella</strong> durante tutti i giorni feriali dalle 08:00 alle 14:00 (con rientri pomeridiani il martedì e giovedì). L'accesso è gratuito e immediato presentando la tessera sanitaria.
        </div>
      </div>
    </div>
  );
}
