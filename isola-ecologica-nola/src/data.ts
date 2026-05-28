/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WasteItem, BookingItem, TrashDay } from './types';

export const WASTE_DICT: WasteItem[] = [
  // Isola Ecologica (RAEE, Ingombranti, etc.)
  {
    id: 'w1',
    name: 'Televisore o Monitor',
    category: 'isola_ecologica',
    instructions: 'Conferire esclusivamente all\'Isola Ecologica di Via Sarnella come RAEE (Raggruppamento R3).',
    weightEstimated: 'pesante',
    icon: '💻',
    recyclabilityRate: 92,
  },
  {
    id: 'w2',
    name: 'Frigorifero o Congelatore',
    category: 'isola_ecologica',
    instructions: 'Contiene gas refrigeranti climalteranti. Conferire all\'Isola Ecologica o prenotare il ritiro gratuito a domicilio.',
    weightEstimated: 'pesante',
    icon: '❄️',
    recyclabilityRate: 95,
  },
  {
    id: 'w3',
    name: 'Materasso',
    category: 'isola_ecologica',
    instructions: 'Rifiuto ingombrante. Portare all\'Isola Ecologica o prenotare il ritiro gratuito tramite il nostro modulo o numero verde.',
    weightEstimated: 'pesante',
    icon: '🛏️',
    recyclabilityRate: 65,
  },
  {
    id: 'w4',
    name: 'Oli Vegetali Usati (da Frittura)',
    category: 'oli_esausti',
    instructions: 'Raccogliere in bottiglie di plastica chiuse e versare nei contenitori dedicati all\'Isola Ecologica o punti di raccolta sul territorio.',
    weightEstimated: 'medio',
    icon: '🛢️',
    recyclabilityRate: 98,
  },
  {
    id: 'w5',
    name: 'Lavatrice o Lavastoviglie',
    category: 'isola_ecologica',
    instructions: 'Apparecchiatura RAEE (Raggruppamento R2). Conferire in Via Sarnella o richiedere ritiro a domicilio.',
    weightEstimated: 'pesante',
    icon: '💧',
    recyclabilityRate: 94,
  },
  {
    id: 'w6',
    name: 'Lampadine Led e Basso Consumo',
    category: 'isola_ecologica',
    instructions: 'RAEE (Raggruppamento R5). Non gettare nel vetro comune o indifferenziato. Consegnare all\'Isola Ecologica o nei negozi.',
    weightEstimated: 'leggero',
    icon: '💡',
    recyclabilityRate: 88,
  },
  {
    id: 'w7',
    name: 'Smartphone e Tablet',
    category: 'isola_ecologica',
    instructions: 'RAEE di piccole dimensioni (R4). Contengono metalli preziosi riciclabili. Portare all\'Isola Ecologica per il massimo recupero.',
    weightEstimated: 'leggero',
    icon: '📱',
    recyclabilityRate: 96,
  },
  {
    id: 'w8',
    name: 'Mobili in Legno (Armadi, Tavoli)',
    category: 'isola_ecologica',
    instructions: 'Rifiuto ingombrante in legno riciclabile. Conferire in Via Sarnella o richiedere il ritiro gratuito porta a porta per volumi importanti.',
    weightEstimated: 'pesante',
    icon: '🪵',
    recyclabilityRate: 85,
  },

  // Porta a Porta - Vetro
  {
    id: 'w9',
    name: 'Bottiglie e Barattoli di Vetro',
    category: 'vetro',
    instructions: 'Sciacquare brevemente. Rimuovere tappi in plastica o metallo. Conferire nel mastello verde secondo calendario.',
    weightEstimated: 'medio',
    icon: '🍾',
    recyclabilityRate: 100,
  },
  {
    id: 'w10',
    name: 'Bicchiere di Vetro Rotto',
    category: 'secco',
    instructions: 'Attenzione! I bicchieri di cristallo o vetro comune infranto vanno nel Secco Residuo poiché contengono piombo che inquina la filiera.',
    weightEstimated: 'leggero',
    icon: '🍸',
    recyclabilityRate: 0,
  },

  // Porta a Porta - Plastica e Metalli
  {
    id: 'w11',
    name: 'Bottiglie di Plastica (PET)',
    category: 'plastica_metalli',
    instructions: 'Schiacciare orizzontalmente per ridurre il volume. Conferire nel sacco giallo multimateriale col tappo avvitato.',
    weightEstimated: 'leggero',
    icon: '🥤',
    recyclabilityRate: 95,
  },
  {
    id: 'w12',
    name: 'Lattine in Alluminio (Bibite)',
    category: 'plastica_metalli',
    instructions: 'Alluminio riciclabile all\'infinito. Sciacquare e inserire nel sacco del multimateriale plastica/metalli.',
    weightEstimated: 'leggero',
    icon: '🥫',
    recyclabilityRate: 100,
  },
  {
    id: 'w13',
    name: 'Vaschette di Polistirolo',
    category: 'plastica_metalli',
    instructions: 'Se pulite da residui di cibo, vanno nel sacco multimateriale. Se sporche di cibo indurito/unto, sciacquarle o gettarle nel secco residuo.',
    weightEstimated: 'leggero',
    icon: '🍱',
    recyclabilityRate: 70,
  },

  // Porta a Porta - Umido / Organico
  {
    id: 'w14',
    name: 'Scarti Alimentari e Avanzi di Cibo',
    category: 'umido',
    instructions: 'Inserire esclusivamente in sacchetti biodegradabili e compostabili (es. in Mater-Bi) all\'interno del mastello marrone.',
    weightEstimated: 'leggero',
    icon: '🍎',
    recyclabilityRate: 100,
  },
  {
    id: 'w15',
    name: 'Fondi di Caffè e Bustine di Tè',
    category: 'umido',
    instructions: 'Ottimi ammendanti organici. Inserire direttamente nell\'umido/compost (rimuovere graffette metalliche da tè se presenti).',
    weightEstimated: 'leggero',
    icon: '☕',
    recyclabilityRate: 100,
  },
  {
    id: 'w16',
    name: 'Fiori Recisi e Piccole Piantine',
    category: 'umido',
    instructions: 'Gettare nell\'organico/sfalci verdi. Per grandi potature e residui di giardinaggio importanti, portare all\'Isola Ecologica.',
    weightEstimated: 'leggero',
    icon: '💐',
    recyclabilityRate: 100,
  },

  // Porta a Porta - Carta e Cartone
  {
    id: 'w17',
    name: 'Scatole di Cartone',
    category: 'carta_cartone',
    instructions: 'Piegare e pressare per ridurre l\'ingombro. Rimuovere nastri adesivi larghi e plastica protettiva.',
    weightEstimated: 'medio',
    icon: '📦',
    recyclabilityRate: 95,
  },
  {
    id: 'w18',
    name: 'Giornali, Riviste e Depliant',
    category: 'carta_cartone',
    instructions: 'Gettare nel mastello della carta. Non inserire se plastificati o sporchi di colla o colle viniliche pesanti.',
    weightEstimated: 'leggero',
    icon: '📰',
    recyclabilityRate: 98,
  },
  {
    id: 'w19',
    name: 'Cartone della Pizza Sotto-unto',
    category: 'umido',
    instructions: 'Se molto sporco o ripieno di residui di cibo, va strappato e gettato nell\'UMIDO. Se pulito, va nella CARTA.',
    weightEstimated: 'leggero',
    icon: '🍕',
    recyclabilityRate: 90,
  },

  // Porta a Porta - Secco Residuo (Indifferenziato)
  {
    id: 'w20',
    name: 'Pannolini e Assorbenti',
    category: 'secco',
    instructions: 'Gettare chiusi nel sacco grigio del Secco Residuo. Per famiglie con neonati, è disponibile un servizio di raccolta suppletivo previa richiesta al Comune.',
    weightEstimated: 'medio',
    icon: '👶',
    recyclabilityRate: 0,
  },
  {
    id: 'w21',
    name: 'Spazzolino da Denti',
    category: 'secco',
    instructions: 'Gettare nel Secco Residuo poichè accoppiato con materiali plastici non riciclabili comunemente.',
    weightEstimated: 'leggero',
    icon: '🪥',
    recyclabilityRate: 0,
  },
  {
    id: 'w22',
    name: 'Scontrini Fiscali (Carta Chimica)',
    category: 'secco',
    instructions: 'Gettare nel Secco Residuo! La carta termica degli scontrini reagisce al calore e altera il riciclo della carta tradizionale.',
    weightEstimated: 'leggero',
    icon: '🧾',
    recyclabilityRate: 0,
  },

  // Rifiuti Speciali Urbani (Pile, Farmaci, Indumenti)
  {
    id: 'w23',
    name: 'Farmaci Scaduti',
    category: 'farmaci',
    instructions: 'Non gettare nell\'indifferenziato o nello scarico domestico. Conferire negli appositi contenitori davanti alle farmacie o all\'Isola Ecologica (senza scatola di cartone).',
    weightEstimated: 'leggero',
    icon: '💊',
    recyclabilityRate: 0,
  },
  {
    id: 'w24',
    name: 'Pile e Batterie Esauste',
    category: 'pile',
    instructions: 'Inserire nei contenitori cilindrici situati presso i tabaccai o l\'Isola Ecologica di Nola. Altamente inquinanti se dispersi.',
    weightEstimated: 'leggero',
    icon: '🔋',
    recyclabilityRate: 60,
  },
  {
    id: 'w25',
    name: 'Abiti Usati e Scarpe',
    category: 'vestiti',
    instructions: 'Se in buono stato, inserirli in sacchi chiusi negli appositi cassonetti gialli stradali per indumenti usati o portarli in Via Sarnella.',
    weightEstimated: 'medio',
    icon: '👕',
    recyclabilityRate: 80,
  }
];

export const BOOKING_ITEMS: BookingItem[] = [
  { id: 'b1', name: 'Divano / Poltrona', volumePoints: 4, icon: '🛋️' },
  { id: 'b2', name: 'Materasso (Singolo/Matrimoniale)', volumePoints: 3, icon: '🛏️' },
  { id: 'b3', name: 'Elettrodomestico Grande (Frigo, Lavatrice)', volumePoints: 5, icon: '❄️' },
  { id: 'b4', name: 'Televisore Grande / Tubo Catodico', volumePoints: 2, icon: '📺' },
  { id: 'b5', name: 'Tavolo in Legno o Metallo', volumePoints: 3, icon: '🪵' },
  { id: 'b6', name: 'Sedie (Set da 4)', volumePoints: 2, icon: '🪑' },
  { id: 'b7', name: 'Armadio o Credenza (Scomposta)', volumePoints: 5, icon: '🚪' },
  { id: 'b8', name: 'Bicicletta Vecchia', volumePoints: 2, icon: '🚲' },
  { id: 'b9', name: 'Rottami e Piccoli metalli ingombranti', volumePoints: 2, icon: '🛠️' },
];

export const DAILY_CALENDAR: TrashDay[] = [
  {
    dayName: 'Lunedì',
    key: 'lun',
    wasteTypes: [
      {
        name: 'Secco Residuo',
        category: 'secco',
        icon: '🗑️',
        color: 'bg-zinc-600 text-white',
        description: 'Tutto ciò che non si può riciclare (ceramiche infrante, scontrini, spazzolini).',
        actionRules: 'Esporre nel sacco grigio semitrasparente la domenica sera dalle ore 20:00 alle 24:00.',
      }
    ]
  },
  {
    dayName: 'Martedì',
    key: 'mar',
    wasteTypes: [
      {
        name: 'Organico (Umido)',
        category: 'umido',
        icon: '🍎',
        color: 'bg-amber-800 text-white',
        description: 'Scarti alimentari, fondi di caffè, tovaglioli di carta spessi non stampati.',
        actionRules: 'Esporre nel sacchetto biodegradabile dentro il mastello marrone il lunedì sera (20:00 - 24:00).',
      }
    ]
  },
  {
    dayName: 'Mercoledì',
    key: 'mer',
    wasteTypes: [
      {
        name: 'Plastica e Metalli',
        category: 'plastica_metalli',
        icon: '🥤',
        color: 'bg-yellow-500 text-slate-900',
        description: 'Bottiglie di plastica, lattine in alluminio, vaschette metalliche e pellicole.',
        actionRules: 'Esporre nel sacco giallo traslucido il martedì sera (20:00 - 24:00). Sciacquare prima.',
      }
    ]
  },
  {
    dayName: 'Giovedì',
    key: 'gio',
    wasteTypes: [
      {
        name: 'Organico (Umido)',
        category: 'umido',
        icon: '🍎',
        color: 'bg-amber-800 text-white',
        description: 'Inclusi gli scarti derivanti dal giardino.',
        actionRules: 'Esporre nel sacchetto biodegradabile dentro il mastello marrone il mercoledì sera (20:00 - 24:00).',
      },
      {
        name: 'Vetro',
        category: 'vetro',
        icon: '🍾',
        color: 'bg-emerald-700 text-white',
        description: 'Bottiglie, vasetti di conserve privi di elementi metallici.',
        actionRules: 'Esporre nel mastello rigido verde il mercoledì sera contemporaneamente all\'umido.',
      }
    ]
  },
  {
    dayName: 'Venerdì',
    key: 'ven',
    wasteTypes: [
      {
        name: 'Carta e Cartone',
        category: 'carta_cartone',
        icon: '📦',
        color: 'bg-blue-600 text-white',
        description: 'Scatole piegate, fogli, sacchetti di carta, cartoni pizza puliti.',
        actionRules: 'Esporre nel mastello rigido blu il giovedì sera (20:00 - 24:00). Evitare sacchi in plastica!',
      }
    ]
  },
  {
    dayName: 'Sabato',
    key: 'sab',
    wasteTypes: [
      {
        name: 'Organico (Umido)',
        category: 'umido',
        icon: '🍎',
        color: 'bg-amber-800 text-white',
        description: 'Ultimo conferimento settimanale dell\'organico.',
        actionRules: 'Esporre nel mastello marrone il venerdì sera (20:00 - 24:00).',
      }
    ]
  },
  {
    dayName: 'Domenica',
    key: 'dom',
    wasteTypes: [
      {
        name: 'Nessun Ritiro e Riposo Operatori',
        category: 'secco',
        icon: '🌿',
        color: 'bg-slate-200 text-slate-700 border-dashed border border-slate-300',
        description: 'La domenica notte non si espongono rifiuti. Il lunedì mattina la raccolta riposa.',
        actionRules: 'Nessuna esposizione consentita su tutto il territorio comunale della città di Nola.',
      }
    ]
  }
];

export const CATEGORY_LABELS: { [key: string]: { label: string; color: string; bg: string; icon: string } } = {
  umido: { label: 'Organico / Umido', color: 'text-amber-800 border-amber-300', bg: 'bg-amber-50', icon: '🍎' },
  secco: { label: 'Secco Residuo', color: 'text-zinc-600 border-zinc-300', bg: 'bg-zinc-50', icon: '🗑️' },
  plastica_metalli: { label: 'Plastica e Metalli', color: 'text-amber-600 border-amber-300', bg: 'bg-amber-50/50', icon: '🥤' },
  carta_cartone: { label: 'Carta e Cartone', color: 'text-blue-600 border-blue-200', bg: 'bg-blue-50', icon: '📦' },
  vetro: { label: 'Vetro Rigido', color: 'text-emerald-700 border-emerald-300', bg: 'bg-emerald-50', icon: '🍾' },
  isola_ecologica: { label: 'Solo Isola Ecologica', color: 'text-emerald-800 border-emerald-300', bg: 'bg-emerald-50/40', icon: '🏬' },
  farmaci: { label: 'Farmaci (Contenitore Speciale)', color: 'text-rose-600 border-rose-200', bg: 'bg-rose-50', icon: '💊' },
  pile: { label: 'Pile (Tabaccai / Isola)', color: 'text-indigo-600 border-indigo-200', bg: 'bg-indigo-50', icon: '🔋' },
  vestiti: { label: 'Indumenti Usati (Cassonetti Gialli)', color: 'text-violet-600 border-violet-200', bg: 'bg-violet-50', icon: '👕' },
  oli_esausti: { label: 'Olio Esausto (Punti Raccolta)', color: 'text-orange-600 border-orange-200', bg: 'bg-orange-50', icon: '🛢️' }
};

export const FAQ_LIST = [
  {
    q: "Chi può accedere all'Isola Ecologica di Via Sarnella?",
    a: "Tutti i residenti nel Comune di Nola iscritti nel ruolo della Tassa Rifiuti (TARI). All'ingresso è necessario mostrare la Tessera Sanitaria dell'intestatario dell'utenza (o il codice fiscale) e un documento d'identità valido."
  },
  {
    q: "È gratuito il ritiro ingombranti a domicilio?",
    a: "Sì, il ritiro per le utenze domestiche è totalmente gratuito per un massimo di 3 colli per prenotazione. È possibile concordare la data direttamente tramite il nostro portale o chiamando il Numero Verde della Velia Ambiente al 800.189.022."
  },
  {
    q: "Dove trovo i cassonetti per l'olio esausto da cucina?",
    a: "Puoi portarlo direttamente al centro di raccolta comunale di Via Sarnella. In alternativa, sono presenti fusti di raccolta appositi in alcuni punti strategici e scuole del territorio di Nola."
  },
  {
    q: "Cosa succede se smaltisco rifiuti fuori dell'orario o per strada?",
    a: "L'abbandono di rifiuti è sanzionato severamente dal regolamento comunale di Polizia Locale di Nola con multe da 300€ fino a 3000€ e, in casi gravi o rifiuti speciali industriali, si incorre in sanzioni di rilievo penale. Si prega di usufruire dei canali gratuiti messi a disposizione."
  },
  {
    q: "Come posso ricevere i nuovi mastelli o busti per la differenziata?",
    a: "In caso di nuova utenza o mastello danneggiato/smarrito, occorre recarsi presso l'ufficio ambiente del Comune di Nola oppure richiederli direttamente all'Isola Ecologica esibendo l'ultima bolletta TARI pagata."
  }
];
