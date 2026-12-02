import TradeInLocationPage from "@/components/trade-in/TradeInLocationPage";
import { getTradeInLocationMetadata } from "@/lib/tradeInLocationPages";

export async function generateMetadata() {
  return getTradeInLocationMetadata("caledon");
}

export default function TradeInCaledonPage() {
  return <TradeInLocationPage cityKey="caledon" />;
}
