import React from "react";

function RecipeDetailDrawer({ recipe, onClose }) {
  if (!recipe) return null;

  // Extract nutrients from recipe JSON
  const nutrients = recipe.nutrients || {};

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "400px",
        height: "100%",
        backgroundColor: "#fff",
        boxShadow: "-2px 0 5px rgba(0,0,0,0.3)",
        padding: "20px",
        overflowY: "auto",
        zIndex: 1000,
      }}
    >
      <button onClick={onClose} style={{ float: "right" }}>
        Close
      </button>

      <h2>{recipe.title}</h2>
      <p><strong>Cuisine:</strong> {recipe.cuisine || "N/A"}</p>
      <p><strong>Rating:</strong> {recipe.rating || "N/A"}</p>
      <p><strong>Total Time:</strong> {recipe.total_time || "N/A"} mins</p>
      <p><strong>Serves:</strong> {recipe.serves || "N/A"}</p>
      <p><strong>Description:</strong> {recipe.description || "N/A"}</p>

      {/* ---------------- Nutrition Table ---------------- */}
      <h3>Nutrition</h3>
      {Object.keys(nutrients).length === 0 ? (
        <p>No nutrition info available</p>
      ) : (
        <table
          border="1"
          cellPadding="5"
          cellSpacing="0"
          width="100%"
          style={{ borderCollapse: "collapse" }}
        >
          <thead style={{ backgroundColor: "#f4f4f4" }}>
            <tr>
              <th>Nutrient</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(nutrients).map(([key, value]) => (
              <tr key={key}>
                <td>{key.replace(/([A-Z])/g, " $1")}</td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default RecipeDetailDrawer;