
import Dashboard from "@/components/Dashboard";
export default function Home() {
  return (
    <div className="h-screen  bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
      <h1 className="text-4xl font-bold mb-4 p-6 flex justify-center">
        Real-Time Assets Dashboard
      </h1>

      <Dashboard />
    </div>
  );
}
