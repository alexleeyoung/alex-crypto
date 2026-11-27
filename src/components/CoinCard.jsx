import { Link } from "react-router";
const CoinCard = ({ coin }) => {
  return (
    <Link className="crypto-grid-link" to={`coin/${coin.id}`}>
      <div className="crypto-grid-box">
        <div className="crypto-image-title">
          <img src={coin.image} alt={coin.name} />
          <div className="crypto-title-contianer">
            <h2 className="crypto-title">{coin.name}</h2>
            <p className="crypto-symbol">{coin.symbol}</p>
          </div>
        </div>
        <ul className="price-ul">
          <li>price : ${coin.current_price.toLocaleString()} </li>
          <li
            className={
              coin.price_change_percentage_24h >= 0 ? "positive" : "negative"
            }
          >
            {Number(coin.price_change_percentage_24h).toFixed(4)} %
          </li>
          <li>market cap: {coin.market_cap.toLocaleString()}</li>
        </ul>
      </div>
    </Link>
  );
};

export default CoinCard;
