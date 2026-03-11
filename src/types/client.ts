export type Tier = "S" | "A" | "B" | "C" | "D" | "E";

export type KilosRange = "0-500" | "500-1000" | "1000-2000" | "2000-3000" | "3000+";

export interface FinancialOffer {
  wholesalePrice: number;
  discountPercentage: number;
  finalPrice: number;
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
  exactKilos: number;
  lastVisitDate: string;
  comments: string;
  competitionOffer: FinancialOffer;
  myOffer: FinancialOffer;
}
