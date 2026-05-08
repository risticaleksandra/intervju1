import type React from "react";
import Dropdown from "./Dropdown";

const sortOptions = [
  { id: 1, name: "price-asc" },
  { id: 1, name: "price-desc" },
];

type SortType = {
  setValue: React.Dispatch<React.SetStateAction<string>>;
};

const SortItems = ({ setValue }: SortType) => {
  return <Dropdown options={sortOptions} setValue={setValue} />;
};

export default SortItems;
