"use client";
import { assets as initialAssets } from "@/data/assets";
import { useMockRealtime } from "@/hooks/useMock";
import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

export default function Dashboard() {
    const assets = useMockRealtime(initialAssets);
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search);
    const filteredAssets = assets.filter(asset =>
        asset.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        asset.symbol.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    return (
        <div className="space-y-2">
            <input
                type="text"
                placeholder="Search assets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mb-4 w-full rounded-md border px-3 py-2 outline-none focus:ring"
            />
            {filteredAssets.map(asset => (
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
