export type FilterApiResponse = {
  facets: Facet[];
};

type Facet = {
  key: string;
  items: FacetItem[];
};

type FacetItem = {
  key: string;
};

export type Filter = {
  holidayType: string[];
  productType: string[];
};

export type SelectedFilter = {
  holidayTypes?: string;
  productTypes?: string;
};