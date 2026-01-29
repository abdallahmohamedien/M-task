"use client";

import { assets as initialAssets } from "@/data/assets";
import { useMockRealtime } from "@/hooks/useMock";

export default function Dashboard() {
    const assets = useMockRealtime(initialAssets);

    return (
        <div className="space-y-2 p-10">
            {assets.map(asset => (
                <div
                    key={asset.id}
                    className="flex justify-between border-b pb-2"
                >
                    <span>{asset.name}</span>
                    <span
                        className={
                            asset.change >= 0
                                ? "text-green-500 font-semibold"
                                : "text-red-500 font-semibold"
                        }
                    >
                        ${asset.price}
                    </span>
                    
                </div>
            ))}
        </div>
    );
}
