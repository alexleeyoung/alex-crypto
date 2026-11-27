import CoinCard from "../components/CoinCard";
import LimitSelector from "../components/LimitSelector";
import FilterInput from "../components/FilterInput";
import SortSelector from "../components/SortSelector";
import { BarLoader } from "react-spinners";

const HomePage = ({
  coins,
  loading,
  error,
  limit,
  filter,
  sortBy,
  setFilter,
  setLimit,
  setSortBy,
}) => {
  const filterCoins = coins
    .filter((coin) => {
      return (
        coin.name.toLowerCase().includes(filter.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(filter.toLowerCase())
      );
    })
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case "market_cap_desc":
          return b.market_cap - a.market_cap;
        case "market_cap_asc":
          return a.market_cap - b.market_cap;
        case "price_desc":
          return b.current_price - a.current_price;
        case "price_asc":
          return a.current_price - b.current_price;
        case "change_desc":
          return b.price_change_percentage_24h - a.price_change_percentage_24h;
        case "change_asc":
          return a.price_change_percentage_24h - b.price_change_percentage_24h;
      }
    });

  return (
    <>
      <div className="container">
        {loading && <BarLoader />}
        {error && "ther is an error"}

        {!loading && !error && (
          <>
            <div className="logo">
              <h1>💰crypto Alex </h1>
              <FilterInput
                filter={filter}
                onChangeFilter={(e) => setFilter(e.target.value)}
              />
              <LimitSelector limit={limit} setLimit={setLimit} />
            </div>
            {/* SortSelector */}
            <SortSelector sortBy={sortBy} onSortChange={setSortBy} />
            <div className="crypto-grid-container">
              {filterCoins.length > 0 ? (
                filterCoins.map((coin) => {
                  return (
                    /// coin Card
                    <CoinCard coin={coin} key={coin.id} />
                  );
                })
              ) : (
                <p className="no-coins">no coins match</p>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default HomePage;
