"use client";

import { useEffect, useState } from "react";
import { Asset } from "@/types/asset";

export function useMockRealtime(initialData: Asset[]) {
  const [assets, setAssets] = useState<Asset[]>(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
        console.log("check");
      setAssets(prevAssets =>
        prevAssets.map(asset => {
          const randomChange = (Math.random() - 0.5) *5;
          const updatedPrice = asset.price * (1 + randomChange / 100);

          return {
            ...asset,
            price: Number(updatedPrice.toFixed(2)),
            change: Number(randomChange.toFixed(2)),
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return assets;
}
