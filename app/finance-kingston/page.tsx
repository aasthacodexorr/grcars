import FinanceLocationPage from "@/components/finance/FinanceLocationPage";
import { getFinanceLocationMetadata } from "@/lib/financeLocationPages";

export async function generateMetadata() {
  return getFinanceLocationMetadata("kingston");
}

export default function FinanceKingstonPage() {
  return <FinanceLocationPage cityKey="kingston" />;
}
