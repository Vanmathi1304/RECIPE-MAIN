import React from 'react';
import { Star } from 'lucide-react';
import { formatTime } from '../../utils/formatters';
import './RecipeTable.css';

const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    return (
        <div className="star-rating">
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    size={16}
                    fill={i < fullStars ? "var(--star-color)" : "none"}
                    color={i < fullStars ? "var(--star-color)" : "#d1d5db"}
                    className={i === fullStars && hasHalfStar ? "half-star" : ""}
                />
            ))}
            <span className="rating-text">({rating.toFixed(1)})</span>
        </div>
    );
};

const RecipeTable = ({ recipes, onRowClick, isLoading }) => {
    if (isLoading) {
        return (
            <div className="table-skeleton">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="skeleton-row" />
                ))}
            </div>
        );
    }

    if (recipes.length === 0) {
        return (
            <div className="empty-state">
                <p>No recipes found matching your criteria.</p>
            </div>
        );
    }

    return (
        <div className="table-container card">
            <table className="recipe-table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Cuisine</th>
                        <th>Rating</th>
                        <th>Total Time</th>
                        <th>Servings</th>
                    </tr>
                </thead>
                <tbody>
                    {recipes.map((recipe) => (
                        <tr key={recipe.id} onClick={() => onRowClick(recipe)} className="clickable-row">
                            <td className="truncate-cell" title={recipe.title}>
                                {recipe.title}
                            </td>
                            <td>{recipe.cuisine || 'N/A'}</td>
                            <td>
                                <StarRating rating={recipe.rating} />
                            </td>
                            <td>{formatTime(recipe.total_time)}</td>
                            <td>{recipe.servings || recipe.yield || 'N/A'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default RecipeTable;
