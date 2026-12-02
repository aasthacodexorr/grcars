import TradeInLocationClient from "@/components/trade-in/TradeInLocationClient";
import {
  buildTradeInSchemas,
  getTradeInLocationPage,
  type TradeInLocationKey,
} from "@/lib/tradeInLocationPages";

export default function TradeInLocationPage({
  cityKey,
}: {
  cityKey: TradeInLocationKey;
}) {
  const data = getTradeInLocationPage(cityKey);
  const { serviceSchema, faqSchema, breadcrumbSchema } =
    buildTradeInSchemas(data);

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
      <TradeInLocationClient data={data} />
    </>
  );
}
