import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
function RecipeHomePage() {

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm]= useState("");
    const [submittedSearchTerm, setSubmittedSearchTerm]= useState("")

    function handleSubmit(event){
        event.preventDefault("");
        setSubmittedSearchTerm(searchTerm);
        setSearchTerm("");
    }

    useEffect(()=> {

  
        async function getRecipes(){

            setLoading(true);
            setError(null);

            try{
            const response = await fetch (`https://dummyjson.com/recipes/search?q=${submittedSearchTerm}`);
            if(!response.ok)throw new Error("Something went wrong");
            const data = await response.json();
            console.log(data)
            setRecipes(data.recipes);    
            }
            catch(err) {
                setError(err.message);
            }finally{
                setLoading(false);
            }
        } getRecipes()
    },[submittedSearchTerm])
    if (loading) return <p>Loading..</p>
    if (error) return <p>{error}</p>
    if(!recipes.length)return <p>No recipes found</p>

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input 
            name="searchTerm"
            type="text"
            placeholder="Type the recipe search term"
            value ={searchTerm}
            onChange = {(event)=>setSearchTerm(event.target.value)}
            />

        </form>
        {recipes.map((recipe)=>{
            return (
                <Link key= {recipe.id} to ={`/recipes/${recipe.id}`}><p>{recipe.name}</p></Link>
            )
        })}
        </>
    )

}
export default RecipeHomePage;