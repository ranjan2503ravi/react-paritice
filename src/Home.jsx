import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken_breast"
        );
        setRecipes(res.data.meals);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Chicken Recipes</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {recipes.map((recipe) => (
          <div
            key={recipe.idMeal}
            style={{
              border: "1px solid gray",
              borderRadius: "10px",
              padding: "10px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h3>{recipe.strMeal}</h3>
            <Link to={`/card/${recipe.idMeal}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Home;
