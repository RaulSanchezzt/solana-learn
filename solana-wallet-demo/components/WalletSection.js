"use client";
import { useEffect, useMemo, useState, useCallback } from "react";
import { Connection, clusterApiUrl, PublicKey } from "@solana/web3.js";
import {
  useWallet,
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import {
  WalletModalProvider,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-wallets";
import "@solana/wallet-adapter-react-ui/styles.css";

function isValidSolanaAddress(address) {
  try {
    new PublicKey(address);
    return true;
  } catch {
    return false;
  }
}

function WalletBalance({ network, address }) {
  const [balance, setBalance] = useState(null);
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(10);
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  const getBalanceAndTxs = useCallback(async () => {
    if (!address || !isValidSolanaAddress(address)) {
      setBalance(null);
      setTxs([]);
      setError("Dirección inválida");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const connection = new Connection(endpoint);
      const pubkey = new PublicKey(address);

      const lamports = await connection.getBalance(pubkey);
      setBalance(lamports / 1e9);

      // Obtener firmas paginadas con limit
      const signatures = await connection.getSignaturesForAddress(pubkey, {
        limit,
      });
      const transactions = await Promise.all(
        signatures.map(async (sig) => {
          const tx = await connection.getTransaction(sig.signature);
          return {
            signature: sig.signature,
            slot: sig.slot,
            err: sig.err,
            blockTime: sig.blockTime,
            fee: tx?.meta?.fee,
          };
        })
      );
      setTxs(transactions);
    } catch (e) {
      setError("Error al obtener datos");
      setBalance(null);
      setTxs([]);
    } finally {
      setLoading(false);
    }
  }, [address, endpoint, limit]);

  useEffect(() => {
    getBalanceAndTxs();
  }, [getBalanceAndTxs]);

  if (error) {
    return <p className="mt-4 text-red-500 text-center">{error}</p>;
  }

  if (!address) {
    return (
      <p className="mt-4 text-gray-400 text-center">
        Ingresa una dirección para consultar.
      </p>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      <p className="break-all text-center">
        <strong>Dirección:</strong> {address}
      </p>
      <p className="text-center">
        <strong>Balance:</strong>{" "}
        {balance !== null ? `${balance} SOL` : loading ? "Cargando..." : "-"}
      </p>

      <h3 className="mt-4 text-xl font-semibold text-center">
        Últimas transacciones:
      </h3>

      {loading && <p className="text-center">Cargando transacciones...</p>}

      {!loading && txs.length === 0 && (
        <p className="text-center">No hay transacciones recientes.</p>
      )}

      <ul className="max-h-64 overflow-y-auto space-y-2 text-sm">
        {txs.map(({ signature, slot, err, blockTime, fee }) => (
          <li key={signature} className="p-2 border border-gray-700 rounded">
            <p>
              <strong>Signature:</strong>{" "}
              <a
                href={`https://explorer.solana.com/tx/${signature}?cluster=${network.toLowerCase()}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
              >
                {signature.slice(0, 20)}...
              </a>
            </p>
            <p>
              <strong>Slot:</strong> {slot}
            </p>
            <p>
              <strong>Status:</strong> {err ? "Error" : "Success"}
            </p>
            <p>
              <strong>Fee:</strong>{" "}
              {fee !== undefined ? `${fee} lamports` : "N/A"}
            </p>
            <p>
              <strong>Block time:</strong>{" "}
              {blockTime ? new Date(blockTime * 1000).toLocaleString() : "N/A"}
            </p>
          </li>
        ))}
      </ul>

      {/* Botón cargar más */}
      {!loading && txs.length >= limit && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setLimit(limit + 10)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
          >
            Cargar más
          </button>
        </div>
      )}
    </div>
  );
}

export default function WalletSection({ network }) {
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);
  const wallets = useMemo(() => [new PhantomWalletAdapter()], []);

  const { publicKey } = useWallet();
  const [searchAddress, setSearchAddress] = useState("");
  const [queryAddress, setQueryAddress] = useState("");

  // Por defecto, consulta tu wallet conectada si no hay búsqueda
  const addressToShow = queryAddress || (publicKey ? publicKey.toBase58() : "");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchAddress.trim() === "") return;
    setQueryAddress(searchAddress.trim());
  };

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <div className="flex justify-center mb-4">
            <WalletMultiButton className="!bg-blue-500 hover:!bg-blue-600 !text-white !rounded-lg !px-4 !py-2 !transition" />
          </div>

          <form
            onSubmit={handleSearch}
            className="mb-4 flex justify-center gap-2"
          >
            <input
              type="text"
              placeholder="Introduce dirección Solana"
              value={searchAddress}
              onChange={(e) => setSearchAddress(e.target.value)}
              className="w-80 rounded border border-gray-600 bg-gray-900 px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white rounded px-4 py-2 transition"
            >
              Buscar
            </button>
          </form>

          <WalletBalance network={network} address={addressToShow} />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
