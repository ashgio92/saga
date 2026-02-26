import { ApiProductsResponse, ApiProduct, Product } from '../types/Product';
import { FilterApiResponse } from '../types/Filters';

async function fetchJson<T>(url: string): Promise<T> {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
    }

    return response.json();
}

const mapToProduct = (data: ApiProductsResponse) : Product[] => {
    return data?.results.map(({id, name, images, departure: { groupPrice, singlePrice }}: ApiProduct): Product => ({
        id,
        name,
        images: images[0]?.filename || "",
        price: { groupPrice, singlePrice }
    }));
}

export interface GetProductsProps {
  page?: number;
  filters?: Record<string, string | number | undefined>;
}

export async function getAllProducts({ page = 1, filters }: GetProductsProps): Promise<{ products: Product[]; totalPages: number }> {
  const baseUrl = "https://holiday.saga.co.uk/api/search/products";
  const params = new URLSearchParams();

  // Pagination
  params.append("page", page.toString());

  // Filters

  Object.entries(filters || {}).forEach(([key, value]) => {
    if (value) params.append(key, value.toString());
  });
  const queryString = params.toString().replace(/\+/g, '%20'); // Replace all `+` with `%20`

  const url = `${baseUrl}?${queryString}`;
  
  const data: ApiProductsResponse = await fetchJson(url);

  const products = mapToProduct(data);
  const totalPages = data?.totalPages ? parseInt(data.totalPages, 10) : 1;

  return { products, totalPages };
}

 export async function getSearchFilters<T extends string>(filterKeys: T[]): Promise<Record<T, string[]>> {
  const data = await fetchJson<FilterApiResponse>("https://holiday.saga.co.uk/api/search/facets");
  // Start with an empty object, keyed by the filter keys provided
  const filters: Record<string, string[]> = {};

  data.facets.forEach(facet => {
    // Only map the key if it's one of the keys provided
    if (filterKeys.includes(facet.key as T)) {
      filters[facet.key] = facet.items.map(({ key }) => key);
    }
  });

  // Cast the filters object to match the shape based on `filterKeys`
  const result: Record<T, string[]> = Object.keys(filters).reduce((acc, key) => {
    if (filterKeys.includes(key as T)) {
      acc[key as T] = filters[key];
    }
    return acc;
  }, {} as Record<T, string[]>);

  return result;
}

