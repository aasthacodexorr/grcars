import { AppConfig } from "@/lib/appConfig";

export interface FeaturedVehicle {
  id: string;
  inventory_id?: string | number;
  year: number;
  make: string;
  model: string;
  trim?: string;
  odometer?: number;
  price?: number;
  special_price?: number;
  selling_price?: number;
  image_urls?: string | string[];
  static_images?: Array<{ image_url: string; active: string }>;
  km_miles?: string;
  stock_no?: string;
  drivetrain?: string;
  status?: string;
  [key: string]: unknown;
}

/**
 * Fetches featured vehicles from Typesense API using `appConfig.site.feature_inventory_key`.
 * @returns Array of featured vehicles
 */
export async function getFeaturedVehicles(
  appConfig: AppConfig,
  limit = 8
): Promise<FeaturedVehicle[]> {
  try {
    const {
      feature_inventory_key,
      typesense_host,
      typesense_port,
      typesense_protocol,
      collection,
    } = appConfig.site;

    if (!feature_inventory_key || !typesense_host || !collection) {
      throw new Error("Missing Typesense configuration");
    }

    const url = `${typesense_protocol}://${typesense_host}:${typesense_port}/collections/${collection}/documents/search?q=*&query_by=make,model,trim&sort_by=created_at:desc&limit=${limit}`;

    const response = await fetch(url, {
      headers: { "X-TYPESENSE-API-KEY": feature_inventory_key },
      cache: "no-store",
    });

    if (!response.ok) return [];

    const data = await response.json();
    console.log(data,"datadata");
    
    return (
      data.hits?.map(
        (item: { document: FeaturedVehicle }) => item.document
      ) || []
    );
  } catch (error) {
    console.error("Error fetching featured vehicles:", error);
    return [];
  }
}
