import { useNavigate } from "react-router-dom";
import "../stylingPart/service.css";
import { useState } from "react";

function Service() {
  const [selectedCategory, setSelectedCategory] = useState("Home");
  const navigate = useNavigate();

  const categories = {
    Home: ["🏠 Kitchen", "🛁 Bathroom", "🛏️ Room's", "🏡 Full Home"],
    Fitness: [
      "💪 Personal Training",
      "🧘 Yoga",
      "🏋️ Gym Memberships",
      "🥗 Diet Plans",
    ],
    HealthCare: [
      "👨‍⚕️ Doctor Consultation",
      "💊 Medicine Delivery",
      "🚑 Emergency Services",
    ],
    "Travel Tickets": [
      "✈️ Flight Booking",
      "🚆 Train Tickets",
      "🚌 Bus Reservations",
    ],
    "Ride Booking": ["🚗 Car Rentals", "🏍️ Bike Rentals", "🚕 Taxi Services"],
  };

  const handleItemClick = (category) => {
    if (category === "Home") {
      navigate("/serviceDetails");
    } else {
      navigate("/later");
    }
  };

  return (
    <div className="services-page">
      <h1 className="services-title">🛎️ Our Services</h1>
      <div className="services-container">
        <div className="vertical-div">
          {Object.keys(categories).map((category) => (
            <div
              key={category}
              className={`sub-div ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              <p>{category}</p>
            </div>
          ))}
        </div>
        <div className="category-details">
          <h2>{selectedCategory} Options</h2>
          <ul>
            {categories[selectedCategory].map((item, index) => (
              <li key={index} onClick={() => handleItemClick(selectedCategory)}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="bts">
        <br /> <br />
        <button onClick={() => navigate("/home")} className="home-button">
          🏠 Go to Home
        </button>{" "}
        <br /> <br />
        <button onClick={() => navigate(-1)} className="recent-button">
          To Recent Page📄
        </button>
      </div>
    </div>
  );
}

export default Service;
