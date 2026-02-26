import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './PaginationControls.css';

const PaginationControls = ({
    currentPage,
    totalPages,
    limit,
    onPageChange,
    onLimitChange
}) => {
    const limits = [15, 20, 30, 50];

    return (
        <div className="pagination-bar">
            <div className="limit-selector">
                <span>Show</span>
                <select value={limit} onChange={(e) => onLimitChange(Number(e.target.value))}>
                    {limits.map((l) => (
                        <option key={l} value={l}>
                            {l}
                        </option>
                    ))}
                </select>
                <span>per page</span>
            </div>

            <div className="page-nav">
                <button
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className="nav-btn"
                >
                    <ChevronLeft size={20} />
                </button>

                <div className="page-info">
                    Page <strong>{currentPage}</strong> of <strong>{totalPages || 1}</strong>
                </div>

                <button
                    disabled={currentPage === totalPages || totalPages === 0}
                    onClick={() => onPageChange(currentPage + 1)}
                    className="nav-btn"
                >
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default PaginationControls;
