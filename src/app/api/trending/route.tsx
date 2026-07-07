import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
  try {
    const { data } = await axios.get("https://api.coingecko.com/api/v3/coins/markets", {
  params: {
    vs_currency: "usd",
    order: "market_cap_desc",
    per_page: 50,   // or 100
    page: 1,
    price_change_percentage: "24h"
  }
});
console.log("Backend Data",data)
    return NextResponse.json(data);
  } catch (error) {
    console.log("An error occured", error);
    return NextResponse.json(
      { error: "Failed to fetch token data" },
      { status: 500 },
    );
  }
}
