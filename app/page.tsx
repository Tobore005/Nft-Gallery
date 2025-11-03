"use client";

import { useEffect, useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";

export default function Home() {
  const { address, isConnected } = useAccount();
  const [nfts, setNfts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNFTs() {
      try {
        const walletAddress = isConnected
          ? address
          : "0xED5AF388653567Af2F388E6224dC7C4b3241C544"; // fallback demo wallet

        const res = await fetch(`/api/nfts?address=${walletAddress}`);
        const data = await res.json();
        setNfts(data.result || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchNFTs();
  }, [address, isConnected]);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-gray-100 flex flex-col items-center p-8">
      <div className="flex justify-between w-full max-w-6xl mb-8">
        <h1 className="text-3xl font-bold">NFT Gallery</h1>
        <ConnectButton />
      </div>

      {loading ? (
        <p>Loading NFTs...</p>
      ) : nfts.length === 0 ? (
        <p>No NFTs found.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {nfts.map((nft, i) => {
            const image =
              nft.normalized_metadata?.image ||
              nft.collection_logo ||
              nft.collection_banner_image;
            return (
              <div
                key={i}
                className="bg-[#141414] rounded-2xl overflow-hidden shadow-lg p-4 hover:scale-105 transition-transform"
              >
                {image ? (
                  <img
                    src={image}
                    alt={nft.name || "NFT"}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-full h-64 bg-gray-800 flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}
                <h2 className="mt-4 text-lg font-semibold">
                  {nft.name || "Unnamed NFT"}
                </h2>
                <p className="text-sm text-gray-400">
                  {nft.symbol || "Unknown Collection"}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
