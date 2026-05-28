/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, Info, Landmark } from 'lucide-react';

export default function RecruitmentMap() {
  const [copied, setCopied] = useState(false);
  const addressText = 'Via Sarnella, 80035 Nola NA, Italia';
  const coordsText = '40.9348, 14.5091'; // estimated coordinate for Via Sarnella, Nola

  const handleCopy = () => {
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-[#d9e2d5] flex flex-col md:grid md:grid-cols-12 gap-8 items-stretch">
      {/* Informative column */}
      <div className="md:col-span-5 flex flex-col justify-between">
        <div>
          <span className="text-xs font-bold tracking-widest text-natural-green uppercase block mb-2">Come Raggiungerci</span>
          <h3 className="text-2xl font-display font-bold text-natural-text mb-4">Sede di Via Sarnella</h3>
          
          <p className="text-slate-600 text-sm leading-relaxed mb-6">
            L'isola ecologica di Nola si trova in <strong>Via Sarnella</strong>, in una posizione strategica e facilmente accessibile sia dal centro cittadino che dalle principali arterie della zona industriale (imbocchi SS7bis, raccordo di Nola).
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-natural-bg rounded-2xl border border-[#d9e2d5]/60">
              <MapPin className="text-natural-green w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase opacity-60 block">Indirizzo Ufficiale</span>
                <span className="text-sm font-semibold text-natural-text">{addressText}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-natural-bg rounded-2xl border border-[#d9e2d5]/60">
              <Landmark className="text-natural-green w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase opacity-60 block">Punti di Riferimento</span>
                <span className="text-sm font-semibold text-natural-text">Vicino alla Circumvesuviana e Svincolo Autostradale A16/A30.</span>
              </div>
            </div>

            <div className="flex items-start gap-4 p-3.5 bg-yellow-50/50 rounded-2xl border border-yellow-100">
              <Info className="text-amber-700 w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800 leading-relaxed">
                <strong>Nota per il conferimento:</strong> Presentarsi muniti di Codice Fiscale dell'intestatario dell'utenza (Tessera Sanitaria originaria) e un documento d'identità valido.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={handleCopy}
            className="flex-1 min-w-[150px] px-4 py-3 bg-natural-bg hover:bg-[#d9e2d5] text-natural-text rounded-2xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 border border-[#d9e2d5]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600 animate-bounce" />
                Copiato!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copia Indirizzo
              </>
            )}
          </button>
          
          <a
            href="https://maps.google.com/?q=Isola+Ecologica+Via+Sarnella+Nola"
            target="_blank"
            referrerPolicy="no-referrer"
            className="flex-1 min-w-[150px] px-4 py-3 bg-natural-green hover:bg-natural-darkgreen text-white rounded-2xl text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Navigation className="w-4 h-4" />
            Apri in Navigatore
          </a>
        </div>
      </div>

      {/* Styled illustrative interactive map column */}
      <div className="md:col-span-7 bg-[#ebf2e7] rounded-[24px] relative overflow-hidden flex flex-col items-center justify-center p-4 border border-[#d9e2d5] min-h-[350px]">
        {/* Abstract beautiful stylized town grid resembling Nola's access points */}
        <svg className="absolute inset-0 w-full h-full object-cover select-none" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Grid lines */}
          <path d="M 0 100 Q 150 120 300 100 T 600 120" stroke="#d4ded0" strokeWidth="6" />
          <path d="M 0 280 L 600 280" stroke="#d4ded0" strokeWidth="8" />
          <path d="M 120 0 L 120 400" stroke="#d4ded0" strokeWidth="6" strokeDasharray="4 4" />
          <path d="M 460 0 C 420 150 490 280 430 400" stroke="#d4ded0" strokeWidth="10" />
          <path d="M 280 0 L 280 400" stroke="#4a6741" strokeWidth="12" opacity="0.15" /> {/* Autostrada A16 */}
          
          {/* Main Sarnella Road heading left-right */}
          <path d="M 0 190 Q 200 220 400 195 T 600 215" stroke="#ffffff" strokeWidth="14" />
          <path d="M 0 190 Q 200 220 400 195 T 600 215" stroke="#cbd7c7" strokeWidth="10" />
          <text x="360" y="175" fill="#4a6741" fontSize="11" fontFamily="sans-serif" fontWeight="bold" transform="rotate(2 360 175)" opacity="0.8">
            Via Sarnella
          </text>

          {/* Svincolo tag */}
          <text x="50" y="270" fill="#2d342a" fontSize="10" fontFamily="sans-serif" opacity="0.4">
            Svincolo Nola SS7bis
          </text>

          <text x="440" y="32" fill="#2d342a" fontSize="10" fontFamily="sans-serif" opacity="0.4">
            Dir. Autostrada A16/A30
          </text>
          
          {/* Access Road to Isola Ecologica */}
          <line x1="330" y1="205" x2="330" y2="280" stroke="#ffffff" strokeWidth="12" />
          <line x1="330" y1="205" x2="330" y2="280" stroke="#cbd7c7" strokeWidth="8" />

          {/* Isola Ecologica Building Block */}
          <rect x="360" y="225" width="100" height="45" rx="8" fill="#4a6741" fillOpacity="0.15" stroke="#4a6741" strokeWidth="1.5" />
          <text x="410" y="244" fill="#4a6741" fontSize="10" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
            Isola Ecologica
          </text>
          <text x="410" y="258" fill="#2d342a" fontSize="8" fontFamily="sans-serif" textAnchor="middle" opacity="0.6">
            Centro Raccolta
          </text>

          {/* Cimitero di Nola Landmark */}
          <circle cx="120" cy="80" r="18" fill="white" stroke="#2d342a" strokeWidth="1" strokeOpacity="0.2" fillOpacity="0.8" />
          <text x="120" y="83" fill="#2d342a" fontSize="8" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold" opacity="0.6">
            ⛪
          </text>
          <text x="120" y="110" fill="#2d342a" fontSize="9" fontFamily="sans-serif" textAnchor="middle" opacity="0.6">
            Nola Centro
          </text>

          {/* Circular zone area overlay */}
          <circle cx="330" cy="205" r="45" fill="#4a6741" fillOpacity="0.05" />

          {/* Compass Rose */}
          <g transform="translate(50, 60)" opacity="0.3">
            <circle cx="0" cy="0" r="20" stroke="#2d342a" strokeWidth="1" fill="none" />
            <line x1="0" y1="-22" x2="0" y2="22" stroke="#2d342a" strokeWidth="1" />
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#2d342a" strokeWidth="1" />
            <text x="0" y="-25" fill="#2d342a" fontSize="8" textAnchor="middle" fontWeight="bold">N</text>
          </g>
        </svg>

        {/* Pulsing Destination Pin */}
        <div className="absolute top-[50%] left-[55%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          {/* Ping circles */}
          <div className="relative flex h-14 w-14 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-natural-green opacity-40"></span>
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-natural-green text-white shadow-lg border border-white">
              <MapPin className="w-5 h-5" />
            </div>
          </div>
          
          <div className="bg-[#2d342a] text-white px-3 py-1.5 rounded-xl shadow-md text-[11px] font-bold tracking-tight mt-1 flex items-center gap-1.5 whitespace-nowrap">
            <span>Sede Isola Ecologica</span>
          </div>
        </div>

        {/* Small UI banner overlay */}
        <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl border border-[#d9e2d5] flex items-center justify-between text-xs gap-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            <span className="font-semibold text-natural-text">Coordinate: 14° 30' 32.8&quot; E, 40° 56' 05.3&quot; N</span>
          </div>
          <span className="text-slate-500 font-mono text-[10px]">UTM WGS84</span>
        </div>
      </div>
    </div>
  );
}
