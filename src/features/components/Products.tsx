import { useDeferredValue, useMemo, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import type { Product } from "../utils/productTypes";
import ProductTable from "./ProductTable";
import TableOptions from "./TableOptions";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filter, setFilter] = useState<string>("");
  const [sortOption, setSortOption] = useState<string>("");
  //todo fetch data and filkter data logic
  const { data, error, loading } = useProducts();
  const deferredSearchValue = useDeferredValue(searchTerm);
  const fileteredData: Product[] = useMemo(() => {
    const result = data
      .filter((prod: Product) =>
        prod.title
          ?.toLowerCase()
          .trim()
          .includes(deferredSearchValue.toLowerCase().trim()),
      )
      .filter((el: Product) => (filter ? el.category === filter : true));

    if (sortOption === "price-desc") {
      return [...result].sort((a, b) => b.price - a.price);
    }
    if (sortOption === "price-asc") {
      return [...result].sort((a, b) => a.price - b.price);
    }
    return result;
  }, [data, deferredSearchValue, filter, sortOption]);
  //to do make comoonets for this
  if (error) return <p style={{ color: "red" }}>error</p>;
  if (loading) return <p>Loaidng data...</p>;

  return (
    <>
      <TableOptions
        searchTerm={searchTerm}
        setFilter={setFilter}
        setSortOption={setSortOption}
        setSearchTerm={setSearchTerm}
      />
      <ProductTable data={fileteredData} />
    </>
  );
};

export default Products;
