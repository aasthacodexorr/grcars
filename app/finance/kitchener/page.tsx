import FinanceLocationPage from "@/components/finance/FinanceLocationPage";
import { getFinanceLocationMetadata } from "@/lib/financeLocationPages";

export async function generateMetadata() {
  return getFinanceLocationMetadata("kitchener");
}

export default function FinanceKitchenerPage() {
  return <FinanceLocationPage cityKey="kitchener" />;
}
