import React from 'react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, totalItems, onPageChange }) => {
    if (totalPages <= 1) return null;

    return (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <p>Tổng: **{totalItems}** sản phẩm. Trang **{currentPage}** / **{totalPages}**</p>
            
            <button 
                onClick={() => onPageChange(Math.max(1, currentPage - 1))} 
                disabled={currentPage === 1}
                style={{ padding: '8px 12px', margin: '0 5px' }}
            > 
                &larr; Previous 
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
                <button 
                    key={i + 1} 
                    onClick={() => onPageChange(i + 1)} 
                    style={{ 
                        fontWeight: currentPage === i + 1 ? 'bold' : 'normal', 
                        margin: '0 5px',
                        padding: '8px 12px',
                        backgroundColor: currentPage === i + 1 ? '#007bff' : '#f0f0f0',
                        color: currentPage === i + 1 ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '4px'
                    }}
                > 
                    {i + 1} 
                </button>
            ))}

            <button 
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} 
                disabled={currentPage === totalPages}
                style={{ padding: '8px 12px', margin: '0 5px' }}
            > 
                Next &rarr; 
            </button>
        </div>
    );
};

export default Pagination;