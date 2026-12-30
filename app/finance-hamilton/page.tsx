import FinanceLocationPage from "@/components/finance/FinanceLocationPage";
import { getFinanceLocationMetadata } from "@/lib/financeLocationPages";

export async function generateMetadata() {
  return getFinanceLocationMetadata("hamilton");
}

export default function FinanceHamiltonPage() {
  return <FinanceLocationPage cityKey="hamilton" />;
}
