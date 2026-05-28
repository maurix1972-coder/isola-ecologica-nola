/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Info, HelpCircle, RefreshCw, X } from 'lucide-react';
import { WASTE_DICT, CATEGORY_LABELS } from '../data';
import { WasteItem, WasteCategory } from '../types';

export default function WasteDictionary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<WasteCategory | 'all'>('all');

  // Pre-configured popular searches
  const quickSearches = ['Polistirolo', 'Materasso', 'Lampadine', 'Pizza', 'Scontrini', 'Oli'];

  const filteredItems = useMemo(() => {
    return WASTE_DICT.filter((item) => {
      const matchQuery = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.instructions.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchQuery && matchCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-[#d9e2d5] flex flex-col gap-6">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-natural-green uppercase block mb-1">Dizionario dei Rifiuti</span>
          <h3 className="text-2xl font-display font-bold text-natural-text">«Dove Lo Butto?»</h3>
          <p className="text-slate-500 text-sm mt-1">Cerca un oggetto per scoprire come separarlo correttamente a Nola.</p>
        </div>

        {/* Categories legend toggle */}
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-full font-semibold border transition-all ${
              selectedCategory === 'all'
                ? 'bg-natural-green text-white border-natural-green'
                : 'bg-natural-bg text-natural-text border-[#d9e2d5] hover:bg-gray-100'
            }`}
          >
            Tutti i Rifiuti
          </button>
          {Object.entries(CATEGORY_LABELS).map(([key, labelData]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key as WasteCategory)}
              className={`px-3 py-1.5 rounded-full font-semibold border transition-all flex items-center gap-1 ${
                selectedCategory === key
                  ? 'bg-natural-green text-white border-natural-green shadow-xs'
                  : 'bg-gray-50 text-slate-700 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <span>{labelData.icon}</span>
              <span>{labelData.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Input bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cerca ad esempio: polistirolo, scontrino, olio di frittura, materasso, specchio, cartone..."
          className="w-full pl-12 pr-10 py-4 bg-natural-bg/60 border border-[#d9e2d5] rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-natural-green/40 focus:bg-white text-base transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-4 flex items-center text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Suggested Quick Badges */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500 font-medium">Ricerche frequenti:</span>
        {quickSearches.map((term) => (
          <button
            key={term}
            onClick={() => {
              setSearchQuery(term);
              setSelectedCategory('all');
            }}
            className="px-2.5 py-1 bg-natural-bg hover:bg-natural-lightgreen/50 text-natural-text rounded-lg border border-[#d9e2d5] font-medium transition-all"
          >
            {term}
          </button>
        ))}
        {(searchQuery || selectedCategory !== 'all') && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="text-xs text-rose-600 hover:text-rose-800 font-bold ml-auto flex items-center gap-1 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
            Azzera Filtri
          </button>
        )}
      </div>

      {/* Waste Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const labelMeta = CATEGORY_LABELS[item.category] || CATEGORY_LABELS.secco;

            return (
              <div
                key={item.id}
                className="p-5 rounded-2xl border border-[#d9e2d5]/85 bg-white hover:border-natural-green/50 hover:bg-natural-bg/20 transition-all duration-300 flex items-start gap-4 relative group"
              >
                {/* Visual Icon Box */}
                <div className="w-12 h-12 rounded-xl bg-natural-bg border border-gray-100 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>

                {/* Content Box */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                    <h4 className="font-bold text-natural-text text-base tracking-tight">{item.name}</h4>
                    
                    {/* Weight Label */}
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                      item.weightEstimated === 'pesante'
                        ? 'bg-rose-50 text-rose-700'
                        : item.weightEstimated === 'medio'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-slate-50 text-slate-500'
                    }`}>
                      {item.weightEstimated}
                    </span>
                  </div>

                  {/* Disposition badge instructions */}
                  <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border mb-2 ${labelMeta.color} ${labelMeta.bg}`}>
                    <span>{labelMeta.icon}</span>
                    <span>{labelMeta.label}</span>
                  </span>

                  <p className="text-slate-600 text-xs leading-relaxed">
                    {item.instructions}
                  </p>

                  {/* Recyclability Bar meter */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-[10px] text-slate-400 font-medium">Tasso riciclo:</span>
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-natural-green rounded-full"
                        style={{ width: `${item.recyclabilityRate}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] text-natural-green font-bold">{item.recyclabilityRate}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 px-4 rounded-2xl bg-slate-50 border border-dashed border-gray-200">
          <HelpCircle className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <h4 className="font-bold text-natural-text text-lg">Nessun rifiuto trovato</h4>
          <p className="text-slate-500 text-sm max-w-md mx-auto mt-1">
            Non siamo riusciti a trovare &quot;{searchQuery}&quot;. Prova a cercare parole più semplici oppure contatta l'ufficio ambiente.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 px-4 py-2 bg-natural-green hover:bg-natural-darkgreen text-white font-semibold text-xs rounded-xl tracking-wider uppercase transition-all"
          >
            Mostra tutti i rifiuti
          </button>
        </div>
      )}

      {/* Recyclability information tooltip banner */}
      <div className="bg-natural-bg/70 p-4 rounded-2xl border border-[#d9e2d5] flex items-start gap-3">
        <Info className="w-5 h-5 text-natural-green shrink-0 mt-0.5" />
        <div className="text-xs text-natural-text/90 leading-relaxed">
          <span className="font-bold">Differenziare ad arte:</span> Tutti i materiali conferiti all'Isola Ecologica di Nola in Via Sarnella vengono smistati verso i rispettivi consorzi nazionali di filiera (Corepla, Comieco, Coreve, CiAl, Ricrea, Cobat) garantendo oltre il <strong>90% di effettivo riciclo</strong> per tonnellata depositata.
        </div>
      </div>
    </div>
  );
}
