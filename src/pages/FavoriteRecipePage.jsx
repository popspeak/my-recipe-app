import { Link } from "react-router-dom";
function FavoriteRecipePage({favRecipes}) {
    return (
        
        <>
        {favRecipes.map((recipe)=> {
            return (
                <Link key= {recipe.id} to ={`/recipes/${recipe.id}`}><p>{recipe.name}</p></Link>
            )
        })}
        </>
    )

}
export default FavoriteRecipePage;