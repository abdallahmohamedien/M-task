import { assets } from "@/data/assets";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Real-Time Assets Dashboard
      </h1>

      <ul className="space-y-2">
        {assets.map(asset => (
          <li key={asset.id}>
            {asset.name} - ${asset.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
