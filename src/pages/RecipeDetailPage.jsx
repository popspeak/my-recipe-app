import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function RecipeDetailPage({addToFav}) {

    const [recipe, setRecipe] = useState(null);
    const[loading, setLoading] = useState(true);
    const [error, setError]= useState(null)
    const {id} = useParams();
    let navigate= useNavigate();

    useEffect(()=> {

        async function getRecipe(){

            setLoading(true);
            setError(null);

            try{
                const response = await fetch(`https://dummyjson.com/recipes/${id}`);
                if (!response.ok) throw new Error("Something went wrong");
                const data = await response.json();
                console.log(data);
                setRecipe(data);
            }catch(err){
                setError(err.message);
            }finally{
                setLoading(false);
            }
        } getRecipe()
    }, [id])
    if (loading) return <p>Loading..</p>
    if (error) return <p>{error}</p>
    if (!recipe) return <p>No recipe found </p>
    return (
        <>
        <p>Name: {recipe.name} </p>
        <h3>Ingredients </h3>
        <ul> {recipe.ingredients.map((ingredient)=> <li key={ingredient}>{ingredient}</li>)}</ul>
        <h3>Instructions </h3>
        <ol> {recipe.instructions.map((instruction, index)=> <li key={index}>{instruction}</li>)}</ol>
        
        

        <img src={recipe.image} alt= {recipe.name} width="200px" />
        <button onClick={()=>{addToFav(recipe);navigate("/favorite")}}>Add to Favorite</button> 

        </>
    )



}
export default RecipeDetailPage;