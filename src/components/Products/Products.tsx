import useProducts from "../../hooks/useProducts";
import usePagination from "../../hooks/usePagination"; 
import useFilters from "../../hooks/useFilters";
import { Product } from "../../types/Product"; 
import Pagination from "../pagination/Pagination";
import Filters from "../filters/Filters";
import useQueryFilters from "../../hooks/useQueryFilters";
import './products.css';

const initialFilters = { holidayTypes: "", productTypes: "" };

export default function Products() {
  const { filterSelected, setFilterSelected } = useFilters({ initialFilters });
  const { filterData, isLoading: isLoadingFilters, isError: isErrorFilters } = useQueryFilters({ initialFilters: { HolidayType: [], ProductType: [] } });
  const { page, goToNextPage, goToPreviousPage, setPage } = usePagination();
  const { products, totalPages, isLoading: isLoadingProducts, isError: isErrorProducts } = useProducts({ page, filterSelected });

  const filterOptions = {
    holidayTypes: filterData?.HolidayType.map(key => ({ key, label: key })) || [],
    productTypes: filterData?.ProductType.map(key => ({ key, label: key })) || [],
  };

  if(isLoadingProducts) return <div>Loading...</div>; // eventually create loading and error components

  if(isErrorProducts || isErrorFilters) return <div>Error loading</div>;

  return (
    <>
      <Filters
        filters={filterOptions}
        selectedFilters={filterSelected}
        onChange={(key, value) => setFilterSelected(prev => ({ ...prev, [key]: value }))} // Change filter only if necessary
        clearFilters={() => {
            if(page > 1) {
               setPage(1); 
            }
            setFilterSelected(initialFilters);
        }} 
      />

      {products.length === 0 ? (
        <div>No products found</div>
      ) : (
        <div className="products-container">
          {products.map(({ id, name, images, price: { groupPrice, singlePrice } }: Product) => (
            <div key={id}>
            <h2>{name}</h2>
            <div className="image-container"><img src={images} alt={name} /></div>
            <p>Group Price: £{Math.round(groupPrice.price * 100) / 100}</p>
            <p>Single Price: £{Math.round(singlePrice.price * 100) / 100}</p>
          </div>
        ))}
      </div>
      )}

      <Pagination
        totalPages={totalPages}
        page={page}
        goToNextPage={goToNextPage}
        goToPreviousPage={goToPreviousPage}
      />
    </>
  );
}