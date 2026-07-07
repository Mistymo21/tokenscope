import axios from "axios";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { data } = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&category=meme-token",
    );
    console.log("Backend Data", data);

    return NextResponse.json(data);
  } catch (error) {
    console.log(error);
    return NextResponse.json("An error occured");
  }
}
