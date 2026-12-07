import TradeInLocationPage from "@/components/trade-in/TradeInLocationPage";
import { getTradeInLocationMetadata } from "@/lib/tradeInLocationPages";

export async function generateMetadata() {
  return getTradeInLocationMetadata("milton");
}

export default function TradeInMiltonPage() {
  return <TradeInLocationPage cityKey="milton" />;
}
