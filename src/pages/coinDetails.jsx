import { use, useEffect, useState } from "react";
import { useParams } from "react-router";
import { Link } from "react-router";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";
const CoinDetails = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const API_URL = import.meta.env.VITE_COIN_API_URL;
  useEffect(() => {
    const fetchCoin = async () => {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error("failed to fetch Data");
        const data = await res.json();
        console.log(data);
        setCoin(data);
      } catch (err) {
        console.log(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCoin();
  }, [id]);

  return (
    <>
      <div className="coin-details-container">
        <Link to="/">go back home</Link>
        <h1>{coin ? `${coin.name}  ${coin.symbol}` : "coin details"}</h1>
        {loading && <Spinner />}
        {error && "error"}
        {!loading && !error && (
          <>
            <div className="image">
              <img src={coin.image.large}></img>
            </div>
            <p>{coin.description.en.split(". ")[0] + "."}</p>
            <h3>#{coin.market_cap_rank}</h3>
            {/*  <CoinChart coinId={coin.id} /> */}
          </>
        )}
        <h1>{!loading && !error && !coin && <>there is no coin</>}</h1>
      </div>
    </>
  );
};

export default CoinDetails;
