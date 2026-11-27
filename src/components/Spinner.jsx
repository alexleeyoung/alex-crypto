import { BarLoader } from "react-spinners";
const cssOverride = {
  margin: "0px auto",
  display: "block",
};
const Spinner = ({ color = "red", size = "150" }) => {
  return (
    <>
      <div>
        <BarLoader
          color={color}
          size={size}
          cssOverride={cssOverride}
          aria-label="loading..."
        />
      </div>
    </>
  );
};

export default Spinner;
