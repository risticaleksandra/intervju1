import { memo } from "react";
import type { Product } from "../utils/productTypes";

type ProductTableProps = {
  data: Product[];
};

const ProductTable = ({ data }: ProductTableProps) => {
  //TODO add tailwind style for table
  //TODO add constans for table header
  return (
    <table
      border={1}
      style={{
        borderCollapse: "collapse",
        width: "100%",
        border: "1px solid grey",
      }}
    >
      <thead style={{ border: "1px solid grey" }}>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Category</th>
          <th>Description</th>
          <th>Image</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {data.map((prod: Product) => (
          <tr key={prod.id}>
            <td>{prod.id}</td>
            <td>{prod.title}</td>
            <td>{prod.category}</td>
            <td>{prod.description}</td>
            <td>{prod.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default memo(ProductTable);
