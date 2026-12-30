import FinanceLocationPage from "@/components/finance/FinanceLocationPage";
import { getFinanceLocationMetadata } from "@/lib/financeLocationPages";

export async function generateMetadata() {
  return getFinanceLocationMetadata("brampton");
}

export default function FinanceBramptonPage() {
  return <FinanceLocationPage cityKey="brampton" />;
}
