export type Tier = 'S' | 'A' | 'B' | 'C' | 'D' | 'E';
export type KilosRange = '0-500' | '500-1000' | '1000-2000' | '2000-3000' | '3000+';

export interface FinancialOffer {
  wholesalePrice: number;
  discountPercentage: number;
  finalPrice: number; // Final Price = Wholesale Price * (1 - (Discount / 100))
}

export interface Client {
  id: string;
  storeName: string;
  vat: string;
  phone: string;
  storeManager: string;
  owner: string;
  coffeeBrand: string;
  tier: Tier;
  kilosRange: KilosRange;
  exactKilos: number; // Default: 100
  lastVisitDate: string; // ISO date string
  comments: string;
  competitionOffer: FinancialOffer;
  myOffer: FinancialOffer;
}
