"use client";
import { assets as initialAssets } from "@/data/assets";
import { useMockRealtime } from "@/hooks/useMock";
import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

export default function Dashboard() {
    const assets = useMockRealtime(initialAssets);

    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search);

    const [sortBy, setSortBy] = useState<"name" | "price">("name");
    const [filterType, setFilterType] = useState<"All" | "Stock" | "Crypto">("All");

    const filteredAssets = assets.filter(asset =>
        asset.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        asset.symbol.toLowerCase().includes(debouncedSearch.toLowerCase())
    ).filter(asset =>
        filterType === "All" ? true : asset.type === filterType
    );

    const sortedAssets = [...filteredAssets].sort((a, b) => {
        if (sortBy === "price") {
            return b.price - a.price;
        }
        return a.name.localeCompare(b.name);
    });

    return (
        <div className="space-y-2">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 p-4 md:p-10">
                <input
                    type="text"
                    placeholder="Search assets..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-md border px-3 py-2 outline-none focus:ring"
                />
                <div className="flex flex-col md:flex-row gap-3">

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as "name" | "price")}
                        className="rounded-md border px-3 py-2 w-full sm:w-auto"
                    >
                        <option value="name">Sort by Name</option>
                        <option value="price">Sort by Price</option>
                    </select>


                    <select
                        value={filterType}
                        onChange={(e) =>
                            setFilterType(e.target.value as "All" | "Stock" | "Crypto")
                        }
                        className="rounded-md border px-3 py-2 w-full sm:w-auto"
                    >
                        <option value="All">All Assets</option>
                        <option value="Stock">Stocks</option>
                        <option value="Crypto">Crypto</option>
                    </select>
                </div>
            </div>
            <div className="hidden md:block p-10">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b text-left">
                            <th className="py-2">Asset</th>
                            <th className="py-2">Type</th>
                            <th className="py-2 text-right">Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedAssets.map(asset => (
                            <tr key={asset.id} className="border-b">
                                <td className="py-2">
                                    {asset.name} ({asset.symbol})
                                </td>
                                <td className="py-2">{asset.type}</td>
                                <td
                                    className={
                                        "py-2 text-right font-semibold " +
                                        (asset.change >= 0
                                            ? "text-green-500"
                                            : "text-blue-500")
                                    }
                                >
                                    ${asset.price}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="md:hidden space-y-3 p-10">
                {sortedAssets.map(asset => (
                    <div
                        key={asset.id}
                        className="rounded-lg border p-4 flex justify-between items-center"
                    >
                        <div>
                            <p className="font-semibold">
                                {asset.name} ({asset.symbol})
                            </p>
                            <p className="text-sm text-gray-500">
                                {asset.type}
                            </p>
                        </div>

                        <p
                            className={
                                "font-semibold " +
                                (asset.change >= 0
                                    ? "text-green-500"
                                    : "text-red-500")
                            }
                        >
                            ${asset.price}
                        </p>
                    </div>
                ))}
            </div>

        </div>
    );
}
