import React, { useState } from "react";
import "../stylingPart/servicedetails.css";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ✅ import from your Redux Toolkit slice instead of old action.js
import { addToCart } from "../Redux/features/cartSlice";

const ServiceDetails = () => {
  const [selectedCategory, setSelectedCategory] = useState("Kitchen");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const services = {
    Kitchen: [
      {
        id: 21,
        title: "Chimney Cleaning",
        price: 359,
        duration: "45 mins",
        description:
          "Thorough removal of grease, soot, and blockages from your kitchen chimney. Ensures better ventilation and prevents fire hazards.",
        rating: 4.4,
        reviews: 391,
        image:
          "https://th.bing.com/th/id/OIP.iY2FW94NJJQs3C4xvr4mGAHaDe?w=314&h=164&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      },
      {
        id: 22,
        title: "Chimney & Stove Cleaning",
        price: 450,
        duration: "60 mins",
        description:
          "Deep cleaning of the chimney along with stove degreasing and scrubbing. Restores shine and improves kitchen hygiene.",
        rating: 4.4,
        reviews: 391,
        image:
          "https://housing.com/news/wp-content/uploads/2022/11/chimney-design-compressed.jpg",
      },
    ],
    Bathroom: [
      {
        id: 23,
        title: "Tiles Cleaning",
        price: 300,
        duration: "40 mins",
        description:
          "Scrubbing and stain removal from floor and wall tiles using specialized cleaners. Brings back the original shine and removes mold or grime.",
        rating: 4.5,
        reviews: 290,
        image:
          "https://th.bing.com/th/id/OIP.lNx4fNRyDlAY6LTCTlt9ZQHaEo?w=302&h=188&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      },
      {
        id: 24,
        title: "Entire Bathroom Cleaning",
        price: 700,
        duration: "90 mins",
        description:
          "Comprehensive cleaning of toilet, sink, floor, tiles, and fittings. Eliminates stains, germs, and unpleasant odors for a sparkling bathroom.",
        rating: 4.6,
        reviews: 410,
        image:
          "https://th.bing.com/th/id/OIP.LFP7VC6XxPPYXFjUhWXNWAHaE8?rs=1&pid=ImgDetMain",
      },
    ],
    Rooms: [
      {
        id: 25,
        title: "Wall painting",
        price: 1500,
        duration: "3 hrs",
        description:
          "Professional wall painting with quality finish and neat execution. Includes surface preparation, priming, and clean paint application.",
        rating: 4.7,
        reviews: 500,
        image:
          "https://th.bing.com/th/id/OIP.uos86wR6V619eOP5oiN-egHaHa?w=185&h=185&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      },
      {
        id: 26,
        title: "Sweeping/Mopping",
        price: 250,
        duration: "1/2 hr",
        description:
          "Regular dust removal and floor mopping using disinfectants. Keeps floors clean, shiny, and germ-free.",
        rating: 4.7,
        reviews: 1000,
        image:
          "https://static.vecteezy.com/system/resources/previews/012/683/377/large_2x/house-mopping-and-sweeping-vectro-poster-vector.jpg",
      },
      {
        id: 27,
        title: "Full LivingRoom Cleaning",
        price: 2000,
        duration: "3 hrs",
        description:
          "Dusting, vacuuming, and wiping of all furniture, electronics, and floors. Leaves your living room fresh, neat, and welcoming.",
        rating: 4.7,
        reviews: 500,
        image:
          "https://th.bing.com/th/id/OIP.bJxxG9ZqVc_4CcKLugjHWQHaE5?w=251&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      },
      {
        id: 28,
        title: "Full BedRoom Cleaning",
        price: 2000,
        duration: "3 hrs",
        description:
          "Detailed cleaning of furniture, wardrobes, windows, and floor. Creates a cozy, dust-free, and restful space.",
        rating: 4.7,
        reviews: 500,
        image:
          "https://th.bing.com/th/id/OIP.kJjcWjeFHjkpg95CBynPLwHaFL?w=249&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      },
    ],
    FullHome: [
      {
        id: 29,
        title: "Full Home Cleaning",
        price: 2500,
        duration: "3 hrs",
        description:
          "Top-to-bottom cleaning of all rooms including kitchen and bathroom. Perfect for festive clean-ups or moving in/out situations.",
        rating: 4.7,
        reviews: 500,
        image: "https://images7.alphacoders.com/341/341714.jpg",
      },
    ],
  };

  // ✅ Add to cart using Redux Toolkit slice
  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.title} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
  };

  return (
    <div className="service-container">
      <Link to="/cart">MyCart</Link>

      <h1 className="service-header">Cleaning</h1>

      {/* Category Tabs */}
      <div className="category-tabs">
        {Object.keys(services).map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`category-btn ${
              selectedCategory === category ? "active" : ""
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Service List */}
      <div>
        {services[selectedCategory].map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-info">
              <img
                src={service.image}
                alt={service.title}
                className="service-img"
              />
              <div>
                <h2 className="service-title">{service.title}</h2>
                <div className="service-rating">
                  <span>{service.rating} ★</span>
                  <span>({service.reviews})</span>
                </div>
                <p className="service-price">
                  ₹{service.price} • {service.duration}
                </p>
                <p>{service.description}</p>
              </div>
            </div>
            <button className="add-btn" onClick={() => handleAddToCart(service)}>
              Add
            </button>
          </div>
        ))}

        <div className="bts">
          <br />
          <br />
          <button onClick={() => navigate("/home")} className="home-button">
            🏠 Go to Home
          </button>
          <br />
          <br />
          <button onClick={() => navigate(-1)} className="recent-button">
            To Recent Page 📄
          </button>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default ServiceDetails;
