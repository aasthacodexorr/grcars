import TradeInLocationPage from "@/components/trade-in/TradeInLocationPage";
import { getTradeInLocationMetadata } from "@/lib/tradeInLocationPages";

export async function generateMetadata() {
  return getTradeInLocationMetadata("toronto");
}

export default function TradeInTorontoPage() {
  return <TradeInLocationPage cityKey="toronto" />;
}
