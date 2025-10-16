import "./Product.css";
import Price from "./Price";

export default function Product({ title, idx }) {
  let oldPrice = ["12,495", "11,900", "1,599", "599"];
  let newPrice = ["8,999", "9,199", "899", "278"];
  // Description
  let description = [
    ["8,000 DPI", "5 Programmable Buttons"],
    ["intuitive surface", "designed for iPad Pro"],
    ["designed for iPad Pro", "intuitive surface"],
    ["wireless", "bluetooth"],
  ];

  return (
    <>
      <div className="Product">
        <h4>{title}</h4>
        <p className="description"> {description[idx][0]} </p>
        <p className="description"> {description[idx][1]} </p>
        <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
      </div>
    </>
  );
}
