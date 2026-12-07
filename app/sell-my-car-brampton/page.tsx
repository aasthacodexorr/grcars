import TradeInLocationPage from "@/components/trade-in/TradeInLocationPage";
import { getTradeInLocationMetadata } from "@/lib/tradeInLocationPages";

export async function generateMetadata() {
  return getTradeInLocationMetadata("brampton");
}

export default function TradeInBramptonPage() {
  return <TradeInLocationPage cityKey="brampton" />;
}
