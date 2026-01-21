import { Routes, Route } from "react-router-dom";
import { Contant } from "../Home/Contant";
import { RecipeDetails } from "./Home/RecipeDetails";
import { Navbar } from "./Home/navbar";

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      
      <Route path="/" element={<Contant />} />
      <Route path="/recipe/:id" element={<RecipeDetails />} />
    </Routes>
    </>
  );
}

export default App;
