import { Asset } from "@/types/asset";

export const assets: Asset[] = [
  {
    id: 1,
    name: "Apple",
    symbol: "AAPL",
    price: 182.45,
    change: 1.2,
    type: "Stock",
  },
  {
    id: 2,
    name: "Bitcoin",
    symbol: "BTC",
    price: 42000,
    change: -2.1,
    type: "Crypto",
  },
  {
    id: 3,
    name: "Tesla",
    symbol: "TSLA",
    price: 240.3,
    change: 0.6,
    type: "Stock",
  },
  {
    id: 4,
    name: "Ethereum",
    symbol: "ETH",
    price: 2300,
    change: 1.8,
    type: "Crypto",
  },
];
