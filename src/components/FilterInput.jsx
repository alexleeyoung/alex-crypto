const FilterInput = ({ filter, onChangeFilter }) => {
  return (
    <div className="filter-container">
      <input
        type="text"
        value={filter}
        placeholder="Search by the Name or the Symbol.."
        onChange={onChangeFilter}
      />
    </div>
  );
};

export default FilterInput;
