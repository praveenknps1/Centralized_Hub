import { useEffect } from "react";
import "../stylingPart/products.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { addToCart } from "../Redux/features/cartSlice"; // ✅ from cartSlice
import { fetchProducts } from "../Redux/features/productsSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items: products, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`🛒 ${item.title} added to cart!`, {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
    });
  };

  return (
    <div className="products-container">
      <header className="header">
        <h1>🛍️ Our Products</h1>
        <Link to="/cart" className="cart-link">
          🛒 My Cart
        </Link>
      </header>

      {status === "loading" && <p className="loading-text">⏳ Loading products...</p>}
      {status === "failed" && <p className="error-text">❌ {error}</p>}

      {status === "succeeded" && (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} className="product-image" />
              <div className="product-info">
                <h2 className="product-title">{product.title}</h2>
                <p className="product-description">
                  {product.description.slice(0, 100)}...
                </p>
                <p className="product-price">💵 ₹{product.price}</p>
              </div>
              <button
                className="add-button"
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      <ToastContainer />

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button onClick={() => navigate("/home")} className="home-button">
          🏠 Go to Home
        </button>
        <br /> <br />
        <button onClick={() => navigate(-1)} className="recent-button">
          To Recent Page📄
        </button>
      </div>
    </div>
  );
}

export default Products;
