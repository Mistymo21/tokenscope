import axios from "axios";
import { NextResponse } from "next/server";
import { IoFileTrayFullOutline } from "react-icons/io5";

export async function GET(request: Request, { params }: { params: Promise<{ address: string }> }) {
    try{
        const { address } = await params;
        if (!address) {
            return NextResponse.json(
                { error: "Missing address parameter" },
                { status: 400 }
            );
        }

        // DEXSCREENER API CALL
        const dexScreener = axios.get(`https://api.dexscreener.com/latest/dex/tokens/${address}`);

        // GOPLUS API CALL
        const goPlus = axios.get(`https://api.gopluslabs.io/api/v1/token_security/1`, {
            params: {
                apiKey: process.env.GOPLUS_API_KEY,
                contact_address: address

            }
        });
        // HONEYPOT API CALL
        const honeypot = axios.get(`https://api.honeypot.is/v2/isHoneyPot`, {
            params: {
                address
            }
        });

        // WAIT FOR DEXSCREENER FIRST SO WE CAN GET THE CHAIN ID
        const dexScreenerResponse = await dexScreener;
        const pair = dexScreenerResponse.data.pair?.chainId;
        if (!pair) {
            return NextResponse.json(
                { error: "Failed to fetch chain ID from DexScreener" },
                { status: 500 }
            );
        }

        // GECKO API CALL
        const timeframe = "1d";
        const chartPromise = axios.get(`https://api.geckoterminal.com/api/v2/networks/${pair.chainId}/pools/${pair.pairAddress}/ohlcv/${timeframe}`);

        // MORALIS API CALL
        const holdersPromise = axios.get(`https://deep-index.moralis.io/api/v2/${address}/erc20/owners`, {
            headers: {
                "X-API-Key": process.env.MORALIS_API_KEY || "",
            },
        });

        // WAIT FOR ALL PROMISES TO RESOLVE
        const [
            securityResponse,
            honeypotResponse,
            chartResponse,
            holdersResponse
        ] = await Promise.all([
            goPlus,
            honeypot,
            chartPromise,
            holdersPromise
        ]);
           console.log("Token information fetched successfully", {
            token: pair,
            security: securityResponse.data,
            honeypot: honeypotResponse.data,
            chart: chartResponse.data,
            holders: holdersResponse.data
        });
        return NextResponse.json({
            token :pair,
            security: securityResponse.data,
            honeypot: honeypotResponse.data,
            chart: chartResponse.data,
            holders: holdersResponse.data
        });
    }catch(error){
        return NextResponse.json(
            {error: "Failed to fetch token information"},
            {status: 500}   
        )

    }
}