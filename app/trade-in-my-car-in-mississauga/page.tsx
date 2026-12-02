import TradeInLocationPage from "@/components/trade-in/TradeInLocationPage";
import { getTradeInLocationMetadata } from "@/lib/tradeInLocationPages";

export async function generateMetadata() {
  return getTradeInLocationMetadata("mississauga");
}

export default function TradeInMississaugaPage() {
  return <TradeInLocationPage cityKey="mississauga" />;
}
