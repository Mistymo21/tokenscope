"use client";
import Image from "next/image";
import { AiOutlineSafety } from "react-icons/ai";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import DashboardCard from "@/components/dashboardCard";

type SearchResult = {
  pairAddress: string;
  chainId: string | number;

  baseToken: {
    address: string;
    name: string;
    symbol: string;
  };
  quoteToken: {
    address: string;
    name: string;
    symbol: string;
  };

  liquidity?: {
    usd?: number;
  };

  volume?: {
    h24?: number;
  };

  fdv?: number;

  info?: {
    imageUrl?: string;
    header?: string;
    openGraph?: string;
  };
  dexId: string;
  priceUsd: number;
  pairedCreatedAt: number;
};

type TrendingTokenType = {
  id: number;
  symbol: string;
  name: string;
  image: string;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number;
  current_price: number;
};

type MemeCoinType = {
  id: number;
  name: string;
  symbol: string;
  image: string;
  price_change_percentage_24h: number;
};

type NewPoolType = {
  pair: string;
  liquidity: string;
};

const recentAudits = [
  {
    name: "PEPE",
    score: 92,
  },
  {
    name: "BONK",
    score: 88,
  },
  {
    name: "DOGE",
    score: 84,
  },
];

// const newPools = [
//   {
//     pair: "PEPE / SOL",
//     liquidity: "$1.2M",
//   },
//   {
//     pair: "DOGE / USDC",
//     liquidity: "$840K",
//   },
//   {
//     pair: "BONK / SOL",
//     liquidity: "$650K",
//   },
// ];

const HomePage = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const [results, setResults] = useState<SearchResult[]>([]);
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const [hotMemes, setHotMemes] = useState<MemeCoinType[]>([]);
  const [gainers, setGainers] = useState<TrendingTokenType[]>([]);
  const [losers, setLosers] = useState<TrendingTokenType[]>([]);
  // const [newPools, setNewPools] = useState<NewPoolType[]>([]);

  const handleSelectToken = (address: string) => {
    router.push(`/scan/${address}`);
    setQuery("");
  };

  useEffect(() => {
    const searchToken = async () => {
      try {
        if (!query.trim()) {
          setResults([]);
          setShowDropdown(false);
          return;
        }

        setLoading(true);

        const { data } = await axios.get("/api/search", {
          params: {
            q: query,
          },
        });

        const q = query.toLowerCase();

        const rankedResults = (data.pairs || [])
          .map((token: SearchResult) => {
            let score = 0;

            const name = token.baseToken.name.toLowerCase();
            const symbol = token.baseToken.symbol.toLowerCase();

            if (symbol === q) score += 1000000;
            if (name === q) score += 900000;

            if (symbol.startsWith(q)) score += 500000;
            if (name.startsWith(q)) score += 400000;

            if (symbol.includes(q)) score += 300000;
            if (name.includes(q)) score += 200000;

            score += (token.volume?.h24 ?? 0) * 0.1;
            score += (token.liquidity?.usd ?? 0) * 0.01;

            return { token, score };
          })
          .sort(
            (
              a: { token: SearchResult; score: number },
              b: { token: SearchResult; score: number },
            ) => b.score - a.score,
          )
          .slice(0, 8)
          .map((item: { token: SearchResult; score: number }) => item.token);

        setResults(rankedResults);
        setShowDropdown(true);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    const delay = setTimeout(() => {
      searchToken();
    }, 500); // debounce (prevents API spam)

    return () => clearTimeout(delay);
  }, [query]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await axios.get("/api/dashboard");

        setHotMemes(data.hotMemes);
        setGainers(data.gainers);
        setLosers(data.losers);
        // setNewPools(data.newPools);
      } catch (error) {
        console.log(error);
      } finally {
        setDashboardLoading(false);
      }
    };

    fetchDashboard();

    const interval = setInterval(fetchDashboard, 30000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (value?: number): string => {
    if (!value) return "--";

    if (value >= 1_000_000_000) {
      return `$${(value / 1_000_000_000).toFixed(1)}B`;
    }

    if (value >= 1_000_000) {
      return `$${(value / 1_000_000).toFixed(1)}M`;
    }

    if (value >= 1_000) {
      return `$${(value / 1_000).toFixed(1)}K`;
    }

    return `$${value.toFixed(0)}`;
  };

  const formatChange = (value?: number) => {
    if (!value && value !== 0) return "--";

    // const sign = value > 0 ? "+" : "";
    const arrow = value > 0 ? "▲" : "▼";

    return `${arrow} ${Math.abs(value).toFixed(1)}%`;
  };

  return (
    <div className="text-white mt-24 md:mt-30 w-full px-4">
      <div className="text-center mt-5">
        <h1 className="text-3xl md:text-6xl">UNLOCK ON-CHAIN CLARITY</h1>
        <p className="text-cyan-300 text-sm md:text-base px-2">
          Analyze tokens, explore smart contracts, and reveal market insights
          with paralleled depth
        </p>
      </div>

      <div>
        <div className="flex items-center flex-col w-full ">
          {/* INPUT */}
          <div className="border w-full md:w-150 p-3 rounded-4xl mt-10 md:mt-15 backdrop-blur-sm relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  router.push(`/scan/${query}`);
                }
              }}
              placeholder="Search Token or Contact Address"
              className="outline-none w-full"
            />
          </div>
          {/* RESULT */}
          <div className="">
            {loading ? (
              <p className=" w-full md:w-full backdrop-blur-sm relative">
                Loading
              </p>
            ) : (
              showDropdown &&
              results.length > 0 && (
                // HEADER
                <div className="border w-full md:w-full p-3 rounded-4xl mt-1 backdrop-blur-sm  ">
                  <div className="font-bold">
                    <p>Search Results</p>
                    <div className="">
                      {results.map((token) => (
                        <div
                          key={token.pairAddress}
                          onClick={() =>
                            handleSelectToken(token.baseToken.address)
                          }
                          className="flex flex-col md:flex-row md:justify-between mt-2 gap-2 cursor-pointer"
                        >
                          <div className="flex items-center gap-3 md:flex md:gap-5 w-full">
                            <div className="flex items-center gap-1 animate-pulse  ">
                              <span>
                                {token.info?.imageUrl ? (
                                  <Image
                                    src={token.info?.imageUrl || "?"}
                                    alt={token.baseToken.name}
                                    height={50}
                                    width={50}
                                    className="border  h-8 w-8 md:h-10 md:w-10 rounded-full object-fill "
                                  />
                                ) : (
                                  <div className="w-15 h-15 border bg-gray-700 rounded-4xl" />
                                )}
                              </span>
                            </div>
                            <div>
                              <p className="font-semibold md:text-sm">
                                {token.baseToken.symbol} /{" "}
                                {token.quoteToken.symbol}
                              </p>
                              <p className="text-xs text-zinc-400">
                                {token.baseToken.name}
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-3 text-sm md:text-base">
                            <span className="text-sm">Mkt-Cap {formatNumber(token.fdv)}</span>
                            <span className="text-sm text-green-500">
                              Liq  {formatNumber(token.liquidity?.usd)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-2 md:px-0">
        <div className="p-4">
          <h2 className="mb-4 text-lg font-semibold">REAL-TIME TOKEN RADAR</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <DashboardCard title=" HOT MEME COINS">
              {dashboardLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="h-10 rounded bg-zinc-800 animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                hotMemes.map((coin) => (
                  <div
                    key={coin.id}
                    className="flex justify-between items-center mt-2"
                  >
                    <div className="flex items-center gap-2">
                      <Image
                        src={coin.image}
                        alt={coin.name}
                        width={30}
                        height={30}
                        className="rounded-full"
                      />
                      <p className="text-sm md:text-base">
                        {coin.symbol.toUpperCase()}
                      </p>
                    </div>

                    <span
                      className={
                        coin.price_change_percentage_24h >= 0
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    >
                      {formatChange(coin.price_change_percentage_24h)}
                    </span>
                  </div>
                ))
              )}
            </DashboardCard>


            <DashboardCard title="RECENT AUDITS">
              {recentAudits.map((audit) => (
                <div
                  key={audit.name}
                  className="flex items-center justify-between mt-2"
                >
                  <div className="flex items-center gap-2">
                    <AiOutlineSafety size={20} />
                    <p>{audit.name}</p>
                  </div>

                  <span className="text-green-400">{audit.score}</span>
                </div>
              ))}
            </DashboardCard>

            <DashboardCard title="TOP GAINERS">
              <div>
                {dashboardLoading ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="h-10 rounded bg-zinc-800 animate-pulse"
                      />
                    ))}
                  </div>
                ) : (
                  gainers.slice(0, 3).map((coin) => (
                    <div key={coin.id} className="flex justify-between mt-2">
                      <div className="flex items-center gap-3 md:gap-9">
                        {coin.image ? (
                          <Image
                            src={coin?.image || "?"}
                            alt={coin.name}
                            height={30}
                            width={30}
                            className="border h-10 w-10 rounded-4xl object-fill animate-pulse"
                          />
                        ) : (
                          <div className="h-6 w-6 rounded-full bg-amber-300" />
                        )}
                        <p>{coin.symbol.toUpperCase()}</p>
                      </div>

                      <span className="text-green-400">
                        {formatChange(coin.price_change_percentage_24h)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </DashboardCard>

            <DashboardCard title="TOP LOSERS">
              {dashboardLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="h-10 rounded bg-zinc-800 animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                losers.slice(0, 3).map((coin) => (
                  <div key={coin.id} className="flex justify-between mt-2">
                    <div className="flex items-center gap-9">
                      {coin.image ? (
                        <Image
                          src={coin.image || "?"}
                          alt={coin.name}
                          height={30}
                          width={30}
                          className="border h-10 w-10 rounded-4xl object-fill animate-pulse"
                        />
                      ) : (
                        <div className="h-6 w-6 rounded-full bg-amber-300" />
                      )}
                      <p>{coin.symbol.toUpperCase()}</p>
                    </div>
                    <span className="text-red-400">
                      {formatChange(coin.price_change_percentage_24h)}
                    </span>
                  </div>
                ))
              )}
            </DashboardCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
