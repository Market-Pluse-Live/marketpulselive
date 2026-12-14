import { NextResponse } from "next/server";

// $9.99/month Market Pulse Live checkout page
const PRO_CHECKOUT_URL =
	"https://whop.com/market-pulse-live/market-pulse-live-copy-7313";

export async function POST() {
	return NextResponse.json({
		purchaseUrl: PRO_CHECKOUT_URL,
	});
}
