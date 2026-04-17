import { Routes, Route } from "react-router-dom";
import RecipeHomePage from "./pages/RecipeHomePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import FavoriteRecipePage from "./pages/FavoriteRecipePage";
import AddRecipePage from "./pages/AddRecipePage";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";


function App() {

  
   

     const [favRecipes, setFavRecipes] = useState(()=>{

      const saved = localStorage.getItem("favRecipes")
      return saved? JSON.parse(saved):[]
     })

     useEffect(()=> {
      localStorage.setItem("favRecipes", JSON.stringify((favRecipes)))
     },[favRecipes])

     function addToFav(recipe){
      setFavRecipes((prev)=>prev.find((foundRecipe)=>foundRecipe.id===recipe.id)? [...prev]: [...prev,recipe])
     
    }

    

  return (
    <>
    <Link to={`/favorite`}>Favorite Recipes</Link>
    <br/>
    <Link to ={`/add-recipe`}>Add a recipe</Link>
    <Routes>
      <Route path="/" element={<RecipeHomePage/>}/>
      <Route path="/recipes/:id" element={<RecipeDetailPage addToFav={addToFav}/>}/>
      <Route path="/favorite" element={<FavoriteRecipePage favRecipes={favRecipes}/>}/>
      <Route path="/add-recipe" element={<AddRecipePage/>}/>


    </Routes>
    </>
  )

  

}

export default App;