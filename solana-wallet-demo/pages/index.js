import { useState } from "react";
import dynamic from "next/dynamic";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";

const WalletSection = dynamic(() => import("../components/WalletSection"), {
  ssr: false,
});

export default function Home() {
  const [network, setNetwork] = useState(WalletAdapterNetwork.Devnet);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-12">
      <h1 className="text-4xl font-bold mb-8">💰 Solana Wallet Balance</h1>

      {/* Selector de red */}
      <div className="mb-6 flex items-center gap-3">
        <label className="text-lg">Seleccionar red:</label>
        <select
          value={network}
          onChange={(e) => setNetwork(e.target.value)}
          className="bg-gray-800 border border-gray-600 rounded px-4 py-2 focus:outline-none focus:border-blue-500"
        >
          <option value={WalletAdapterNetwork.Devnet}>Devnet</option>
          <option value={WalletAdapterNetwork.Mainnet}>Mainnet</option>
        </select>
      </div>

      {/* Caja central */}
      <div className="bg-gray-800 rounded-xl shadow-lg p-6 w-full max-w-3xl border border-gray-700">
        <WalletSection network={network} />
      </div>
    </div>
  );
}
