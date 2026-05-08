type SearchInputType = {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
};

const SearchInput = ({ searchTerm, setSearchTerm }: SearchInputType) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  return (
    <div className="flex">
      <label htmlFor="search" className="self-center">
        Find
      </label>
      <input
        className="border border-gey-300 rounded m-1"
        id="search"
        name="searchTerm"
        type="text"
        value={searchTerm}
        onChange={handleSearchChange}
      />
    </div>
  );
};

export default SearchInput;
