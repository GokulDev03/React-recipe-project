import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Home/Contant.css";



export const Contant = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const [filter,setFilter]=useState("All")

  useEffect(() => {
    fetch("https://api-recipe.vercel.app/recipes")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    
    <div className="recipe-container">
    
      {data.map((item) => (
        <div
          className="recipe-card"
          key={item.id}
          onClick={() => navigate(`/recipe/${item.id}`)}
        >
          <h3>{item.title}</h3>
         <div className="colors">
          <p className="para1">{item.level}</p>
          <p className={`type ${item.isVeg ? "veg":"nonveg"}`}>{item.isVeg ? "Veg":"Non Veg"}</p>
          <p className="para3">{item.time}</p>
          </div>
           <img src={item.image} alt={item.name} />
        </div>
      ))}
    </div>
  );
};
