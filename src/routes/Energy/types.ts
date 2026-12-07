export type TariffDay = 'past' | 'today' | 'tomorrow';

export interface TariffPoint {
  startsAt: Date;
  label: string;
  /** €/kWh incl. energy tax and VAT. */
  price: number;
  /** €/kWh without energy tax and VAT; null when Zonneplan leaves it out. */
  taxExcludedPrice: number | null;
  day: TariffDay;
}

export interface PriceWindow {
  startIndex: number;
  endIndex: number;
  startsAt: Date;
  endsAt: Date;
  averagePrice: number;
}

export interface TodayTariffStats {
  min: number;
  max: number;
  minAt: Date;
  maxAt: Date;
}
