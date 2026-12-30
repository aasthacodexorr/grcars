import FinanceLocationPage from "@/components/finance/FinanceLocationPage";
import { getFinanceLocationMetadata } from "@/lib/financeLocationPages";

export async function generateMetadata() {
  return getFinanceLocationMetadata("barrie");
}

export default function FinanceBarriePage() {
  return <FinanceLocationPage cityKey="barrie" />;
}
