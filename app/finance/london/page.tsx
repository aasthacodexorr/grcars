import FinanceLocationPage from "@/components/finance/FinanceLocationPage";
import { getFinanceLocationMetadata } from "@/lib/financeLocationPages";

export async function generateMetadata() {
  return getFinanceLocationMetadata("london");
}

export default function FinanceLondonPage() {
  return <FinanceLocationPage cityKey="london" />;
}
