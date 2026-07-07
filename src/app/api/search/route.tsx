import axios from "axios";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const query = searchParams.get("q");

    const { data } = await axios.get(
      `https://api.dexscreener.com/latest/dex/search?q=${query}`,
    );


    return NextResponse.json(data);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch token data" },
      { status: 500 },
    );
  }
}
