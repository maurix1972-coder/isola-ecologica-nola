/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type WasteCategory =
  | 'umido'
  | 'secco'
  | 'plastica_metalli'
  | 'carta_cartone'
  | 'vetro'
  | 'isola_ecologica'
  | 'farmaci'
  | 'pile'
  | 'vestiti'
  | 'oli_esausti';

export interface WasteItem {
  id: string;
  name: string;
  category: WasteCategory;
  instructions: string;
  weightEstimated: 'leggero' | 'medio' | 'pesante';
  icon: string;
  recyclabilityRate: number; // percentage
}

export interface BookingItem {
  id: string;
  name: string;
  volumePoints: number; // space points estimation
  icon: string;
}

export interface BookingFormState {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  items: { [itemId: string]: number }; // itemId -> qty
  date: string;
  timeSlot: string;
}

export interface TrashDay {
  dayName: string;
  key: string; // 'lun' | 'mar' | 'mer' | 'gio' | 'ven' | 'sab' | 'dom'
  wasteTypes: {
    name: string;
    category: WasteCategory;
    icon: string;
    color: string;
    description: string;
    actionRules: string;
  }[];
}
