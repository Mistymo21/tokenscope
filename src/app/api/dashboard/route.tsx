import { NextResponse } from "next/server";
import axios from "axios";

type Coin = {
  market_cap_rank?: number;
  price_change_percentage_24h?: number | null;
};

export async function GET() {
  try {
    const [trendingRes, memeRes] = await Promise.all([
      axios.get<Coin[]>(
        "https://api.coingecko.com/api/v3/coins/markets",
        {
          params: {
            vs_currency: "usd",
            order: "market_cap_desc",
            per_page: 50,
            page: 1,
            price_change_percentage: "24h",
          },
        }
      ),

      axios.get(
        "https://api.coingecko.com/api/v3/coins/markets",
        {
          params: {
            vs_currency: "usd",
            category: "meme-token",
            order: "volume_desc",
            per_page: 50,
            page: 1,
            price_change_percentage: "24h",
          },
        }
      ),
    ]);

    const marketCoins = trendingRes.data;

    const filteredTokens = marketCoins.filter(
      (coin): coin is Coin & { market_cap_rank: number } =>
        typeof coin.market_cap_rank === "number" && coin.market_cap_rank > 20
    );

    const gainers = [...filteredTokens]
      .sort(
        (a, b) =>
          (b.price_change_percentage_24h ?? 0) -
          (a.price_change_percentage_24h ?? 0)
      )
      .slice(0, 3);

    const losers = [...filteredTokens]
      .sort(
        (a, b) =>
          (a.price_change_percentage_24h ?? 0) -
          (b.price_change_percentage_24h ?? 0)
      )
      .slice(0, 3);

    const hotMemes = [...memeRes.data]
      .sort(
        (a, b) =>
          (b.price_change_percentage_24h ?? 0) -
          (a.price_change_percentage_24h ?? 0)
      )
      .slice(0, 3);

    return NextResponse.json({
      hotMemes,
      gainers,
      losers,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}