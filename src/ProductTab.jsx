import "./ProductTab.css";
import Product from "./Product";

export default function ProductTab() {
  return (
    <>
      <div className="category">
        <h3>Blockbuster Deals | Shop Now</h3>
      </div>
      <div className="ProductTab">
        <Product title="Logitech Mx Master" idx={0} />
        <Product title="Apple Pencil (2nd Gen)" idx={1} />
        <Product title="Zebronics Zeb-Transformer" idx={2} />
        <Product title="Petronics Toad 23" idx={3} />
      </div>
    </>
  );
}
