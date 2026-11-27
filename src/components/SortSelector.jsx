const SortSelector = ({ sortBy, onSortChange }) => {
  return (
    <div className="Sort-container">
      <label htmlFor="sort-selector"> sort by : </label>
      <select
        id="sort-selector"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="market_cap_desc">Market cap (high to low)</option>
        <option value="market_cap_asc">Market cap (low to high )</option>
        <option value="price_desc">price (high to low)</option>
        <option value="price_asc">price(low to high)</option>
        <option value="change_desc">24h change (high to low )</option>
        <option value="change_asc">24 change(low to high)</option>
      </select>
    </div>
  );
};

export default SortSelector;
