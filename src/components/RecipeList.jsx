import React, { useEffect, useState } from "react";
import StarRating from "./StarRating";
import RecipeDetailDrawer from "./drawer/RecipeDetailDrawer";

const API_URL = "http://127.0.0.1:5000/recipes";
const SEARCH_URL = "http://127.0.0.1:5000/recipes/search";

function RecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchTitle, setSearchTitle] = useState("");

  // Fetch all recipes initially or by pagination
  useEffect(() => {
    fetchRecipes();
  }, [page, limit]);

  const fetchRecipes = async () => {
    try {
      const res = await fetch(`${API_URL}?page=${page}&limit=${limit}`);
      const data = await res.json();
      setRecipes(data.data || []);
    } catch (err) {
      console.error("Error fetching recipes:", err);
    }
  };

  // Fetch recipes by search
  const searchRecipes = async () => {
    if (!searchTitle.trim()) {
      fetchRecipes(); // If search empty, reload all
      return;
    }

    try {
      const query = new URLSearchParams({
        title: searchTitle.trim()
      }).toString();
      const res = await fetch(`${SEARCH_URL}?${query}`);
      const data = await res.json();
      console.log("Search results:", data); // Debug
      setRecipes(data.data || []);
      setPage(1); // Reset page on search
    } catch (err) {
      console.error("Error searching recipes:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Recipes</h2>

      {/* Search Bar */}
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          style={{ padding: "5px", width: "200px" }}
        />
        <button onClick={searchRecipes} style={{ marginLeft: "5px" }}>
          Search
        </button>
      </div>

      {/* Results per page */}
      <label>
        Results per page:&nbsp;
        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1);
          }}
        >
          <option value={15}>15</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
      </label>

      {/* Recipes Table */}
      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        width="100%"
        style={{ marginTop: "15px", borderCollapse: "collapse" }}
      >
        <thead style={{ backgroundColor: "#f4f4f4" }}>
          <tr>
            <th>Title</th>
            <th>Cuisine</th>
            <th>Rating</th>
            <th>Total Time (mins)</th>
            <th>Serves</th>
          </tr>
        </thead>
        <tbody>
          {recipes.length === 0 ? (
            <tr>
              <td colSpan="5" align="center">
                No recipes found
              </td>
            </tr>
          ) : (
            recipes.map((recipe, index) => (
              <tr
                key={index}
                onClick={() => setSelectedRecipe(recipe)}
                style={{ cursor: "pointer" }}
              >
                <td
                  style={{
                    maxWidth: "200px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}
                  title={recipe.title}
                >
                  {recipe.title || "N/A"}
                </td>
                <td>{recipe.cuisine || "N/A"}</td>
                <td>
                  <StarRating rating={recipe.rating} />
                </td>
                <td>{recipe.total_time ?? "N/A"}</td>
                <td>{recipe.serves || "N/A"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ marginTop: "15px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Previous
        </button>
        &nbsp; Page {page} &nbsp;
        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>

      {/* Drawer for recipe details */}
      <RecipeDetailDrawer
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

export default RecipeList;