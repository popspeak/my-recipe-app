import { useState } from "react";
function AddRecipePage(){

    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function handleSubmit(event){
        event.preventDefault();
        setLoading(true);
        setError(null);
        
        try{
        const response = await fetch(`https://dummyjson.com/recipes/add`, {
            method: "POST",
            headers:{
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                name: name
            })
        })
        if(!response.ok) throw new Error("Something went wrong");
        const data = await response.json();
        setName("");

        } catch (err){
            setError(err.message)
        } finally {
            setLoading(false)
        }

    }
    

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input
            name="name"
            type="text"
            placeholder="Enter the recipe name"
            value ={name}
            onChange= {(event)=>setName(event.target.value)}
            />
     <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Name"}
                </button>


        </form>
                {error && <p>{error}</p>}
        </>
    )

}
export default AddRecipePage;