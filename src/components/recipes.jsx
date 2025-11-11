import { useEffect, useState } from "react";
import "../stylingPart/recipes.css";
import { useNavigate } from "react-router-dom";

function Recipes() {
  const [recArr, setRecArr] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((res) => setRecArr(res.recipes))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="recipes-container">
      <header className="header">
        <h1>🍽️ Delicious Recipes</h1>
        <p className="subtitle">Explore tasty delights from around the world 🌍</p>
      </header>

      {recArr.length > 0 ? (
        <div className="recipes-grid">
          {recArr.map((recipe) => (
            <div key={recipe.id} className="recipe-card">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="recipe-image"
              />
              <div className="recipe-details">
                <h2 className="recipe-name">🍜 {recipe.name}</h2>
                <p className="recipe-description">
                  📖 {recipe.instructions.slice(0, 120)}...
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="loading-text">⏳ Loading deliciousness...</p>
      )}
        <br /> <br />
          <button onClick={() => navigate("/home")} className="home-button">
    🏠 Go to Home
  </button> <br /> <br />
  <button onClick={() => navigate(-1)} className="recent-button">
  To Recent Page📄
  </button>
    </div>
  );
}

export default Recipes;
