import product from "../product";

function Price() {
  return (
    <h3 className="product-price">
      ₦{product.price.toLocaleString("en-NG")}
    </h3>
  );
}

export default Price;
