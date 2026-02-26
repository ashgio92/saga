import { useQuery } from '@tanstack/react-query';  
import { SelectedFilter } from "../types/Filters";  
import { getAllProducts } from "../services/ProductService";

const fetchProducts = async ({ page, filters }: { page: number; filters: SelectedFilter }) => {
  const response = await getAllProducts({ page, filters });
  return response;  // Return products and totalPages
};

interface UseProductsProps {
  page: number;
  filterSelected: SelectedFilter;
}

export default function useProducts({ page, filterSelected }: UseProductsProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', page, filterSelected],  
    queryFn: () => fetchProducts({ page, filters: filterSelected }),
    refetchOnWindowFocus: false, 
  });

  return {
    products: data?.products || [], 
    totalPages: data?.totalPages || 1,
    isLoading,
    isError
  };
}