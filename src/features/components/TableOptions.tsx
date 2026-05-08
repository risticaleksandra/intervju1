import SearchInput from "../../shared/components/SearchInput";
import SortItems from "../../shared/components/SortItems";
import CategoryDropdown from "./CategoryDropdown";

const MENS_CLOTHOING = "men's clothing";
const JALAWRY = "jewelery";
const ELECTRONICS = "electronics";
const WOMEN_CHLOTHING = "women's clothing";

const categoryOptions = [
  { id: 1, name: MENS_CLOTHOING },
  { id: 2, name: JALAWRY },
  { id: 3, name: ELECTRONICS },
  { id: 4, name: WOMEN_CHLOTHING },
];

type TableOptionProps = {
  searchTerm: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
  setSortOption: React.Dispatch<React.SetStateAction<string>>;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
};

const TableOptions = ({
  searchTerm,
  setFilter,
  setSortOption,
  setSearchTerm,
}: TableOptionProps) => {
  return (
    <div className="flex w-full justify-between">
      <SearchInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CategoryDropdown options={categoryOptions} setValue={setFilter} />
      <SortItems setValue={setSortOption} />
    </div>
  );
};

export default TableOptions;
