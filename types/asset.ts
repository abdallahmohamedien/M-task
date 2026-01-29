export type AssetType = "Stock" | "Crypto";

export interface Asset {
  id: number;
  name: string;
  symbol: string;
  price: number;
  change: number;
  type: AssetType;
}
