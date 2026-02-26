import { useState } from "react";
import { getSearchFilters } from "../services/ProductService";
import { useQuery } from '@tanstack/react-query';  

export default function useQueryFilters<T extends Record<string, string[]>>({ initialFilters }: { initialFilters: T }) {
    const { data, isLoading, isError } = useQuery({
      queryKey: ['filters', Object.keys(initialFilters)],
      queryFn: () => getSearchFilters(Object.keys(initialFilters)),
      refetchOnWindowFocus: false, // Don't refetch when window is focused
    });

  return { filterData: data, isLoading, isError };
}