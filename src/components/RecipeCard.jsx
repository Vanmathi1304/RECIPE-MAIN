function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <h2>{recipe.cuisine}</h2>

      <p>{recipe.description}</p>
      <p><strong>Cook Time:</strong> {recipe.cook_time} mins</p>
      <p><strong>Country:</strong> {recipe.Country_State}</p>

      <h4>Ingredients</h4>
      <ul>
        {recipe.ingredients?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <a href={recipe.URL} target="_blank" rel="noreferrer">
        View Full Recipe
      </a>
    </div>
  );
}

export default RecipeCard;