import FinanceLocationClient from "@/components/finance/FinanceLocationClient";
import {
  buildFinanceSchemas,
  getFinanceLocationPage,
  type FinanceLocationKey,
} from "@/lib/financeLocationPages";

export default function FinanceLocationPage({
  cityKey,
}: {
  cityKey: FinanceLocationKey;
}) {
  const data = getFinanceLocationPage(cityKey);
  const { serviceSchema, faqSchema, breadcrumbSchema } =
    buildFinanceSchemas(data);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FinanceLocationClient data={data} />
    </>
  );
}
