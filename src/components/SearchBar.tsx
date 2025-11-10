import React from 'react';

interface SearchBarProps {
    searchTerm: string;
    onSearchChange: (searchTerm: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
    return (
        <input 
            type="text" 
            placeholder="🔍 Tìm kiếm theo tên..." 
            value={searchTerm} 
            onChange={(e) => onSearchChange(e.target.value)} 
            style={{ marginRight: '10px', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
    );
};

export default SearchBar;