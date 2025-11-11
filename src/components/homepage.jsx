import { useNavigate } from "react-router-dom";
import "../stylingPart/home.css"

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <div className="home-content">
                <h1 className="home-title">🌐 Your Centralized Hub for Everything</h1>
                <p className="home-description">
                    We offer a variety of services, including:
                </p>
                <ul className="home-list">
                    <li>🛍️ Online Shopping for the latest products</li>
                     <li>🌐 Domain Services for businesses and individuals</li>
                      <li>🍽️ Delicious Recipes for every occasion</li>
                </ul>

                <div className="home-buttons">
                    <button onClick={() => navigate("/products")}>🛍️ Products</button>
                    <button onClick={() => navigate("/service")}>🌐 Services</button>
                     <button onClick={() => navigate("/recipe")}>🍽️ Recipes</button>
                    
                </div>
            </div>
        </div>
    );
}

export default Home;
