import React from 'react';
import { Search, Filter } from 'lucide-react';
import './FilterSection.css';

const FilterSection = ({ filters, onFilterChange }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onFilterChange(name, value);
    };

    return (
        <div className="filter-card card">
            <div className="filter-header">
                <Filter size={20} />
                <span>Filters & Search</span>
            </div>

            <div className="filter-grid">
                <div className="filter-group">
                    <label>Title</label>
                    <div className="input-with-icon">
                        <Search size={16} className="input-icon" />
                        <input
                            type="text"
                            name="title"
                            placeholder="Search recipes..."
                            value={filters.title || ''}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="filter-group">
                    <label>Cuisine</label>
                    <select name="cuisine" value={filters.cuisine || ''} onChange={handleChange}>
                        <option value="">All Cuisines</option>
                        <option value="Italian">Italian</option>
                        <option value="Mexican">Mexican</option>
                        <option value="Indian">Indian</option>
                        <option value="French">French</option>
                        <option value="Asian">Asian</option>
                        <option value="American">American</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Min Rating</label>
                    <select name="rating" value={filters.rating || ''} onChange={handleChange}>
                        <option value="">Any Rating</option>
                        <option value="3">3+ Stars</option>
                        <option value="4">4+ Stars</option>
                        <option value="4.5">4.5+ Stars</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Max Calories</label>
                    <input
                        type="number"
                        name="calories"
                        placeholder="e.g. 500"
                        value={filters.calories || ''}
                        onChange={handleChange}
                    />
                </div>
            </div>
        </div>
    );
};

export default FilterSection;
