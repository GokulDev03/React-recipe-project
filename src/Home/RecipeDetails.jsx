import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../Home/RecipeDetails.css"

export const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    fetch(`https://api-recipe.vercel.app/recipes/${id}`)
      .then(res => res.json())
      .then(data => setRecipe(data));
  }, [id]);

  if (!recipe) return <h2>Loading...</h2>;

  return (
    <>
    <div className="recipe-details">
      <button onClick={() => navigate(-1)}> Back</button>

      <h1>{recipe.name}</h1>
      <img src={recipe.image} alt={recipe.name} />
      <div className="color">
      <p className="para1">{recipe.level}</p>
      <p className="para2">{recipe.time}</p>
      <p className={`type ${recipe.isveg ? "veg":"nonveg"}`}>{recipe.isVeg ? "Veg":"Non Veg"}</p>
      </div>

      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>
      </div>
      <div className="ins">
      <h3>Instructions</h3>
      <div className="instructions">
      <ol>
      {recipe.instructions.map((ins,i)=>(
        <li key={i}>{ins}</li>
      ))}
      </ol>
      </div>
      </div>
      </>
    
  );
};
