
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

function App() {
  return (
    <div className="page-container">

      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">

          <div className="col-md-8 col-lg-6">

            <div className="card product-card shadow-lg border-0">

              <div className="image-container">
                <span className="product-badge">BEST SELLER</span>
                <Image />
              </div>

              <div className="card-body p-4">

                <p className="category-label">
                  AUDIO COLLECTION
                </p>

                <Name />

                <Description />

                <div className="d-flex justify-content-between align-items-center mt-4">

                  <Price />

                  <span className="stock-label">
                    ● In Stock
                  </span>

                </div>

                <button className="btn btn-dark w-100 mt-4 buy-button">
                  Add to Cart
                </button>

                <p className="shipping-text text-center mt-3 mb-0">
                  Free delivery on orders above ₦50,000
                </p>

              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default App;
