import Dropdown, { type DropdownType } from "../../shared/components/Dropdown";

const CategoryDropdown = ({ options, setValue }: DropdownType) => {
  return (
    <div>
      <label>Select category</label>
      <Dropdown options={options} setValue={setValue} />
    </div>
  );
};

export default CategoryDropdown;
