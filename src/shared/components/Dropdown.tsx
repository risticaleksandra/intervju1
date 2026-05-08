export type DropdownType = {
  options: { id: number; name: string }[];
  setValue: React.Dispatch<React.SetStateAction<string>>;
};

const Dropdown = ({ options, setValue }: DropdownType) => {
  const handleDropdownSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setValue(e.target.value);
  };
  return (
    <select
      onChange={handleDropdownSelect}
      className="m-1 w-full sm:w-64 border border-gray-300 rounded-md p-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      <option key="0"></option>
      {options.map((option: { id: number; name: string }) => (
        <option key={option.id}>{option.name}</option>
      ))}
    </select>
  );
};

export default Dropdown;
