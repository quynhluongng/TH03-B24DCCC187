import React from 'react';
import { ProductCategory } from '../types/productTypes';

const CATEGORIES: ProductCategory[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

interface FilterControlsProps {
    filterCategory: ProductCategory | '';
    onCategoryChange: (category: ProductCategory | '') => void;
    minPrice: number;
    onMinPriceChange: (price: number) => void;
    maxPrice: number;
    onMaxPriceChange: (price: number) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({
    filterCategory, onCategoryChange, minPrice, onMinPriceChange, maxPrice, onMaxPriceChange
}) => {
    return (
        <>
            <select 
                onChange={(e) => onCategoryChange(e.target.value as ProductCategory | '')} 
                value={filterCategory} 
                style={{ marginRight: '10px', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            >
                <option value="">-- Lọc theo Danh mục --</option>
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            
            <input 
                type="number" 
                placeholder="Giá Min" 
                value={minPrice || ''}
                onChange={(e) => onMinPriceChange(Number(e.target.value) || 0)} 
                style={{ width: '80px', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <input 
                type="number" 
                placeholder="Giá Max" 
                value={maxPrice === Infinity ? '' : maxPrice}
                onChange={(e) => onMaxPriceChange(Number(e.target.value) || Infinity)} 
                style={{ width: '80px', marginLeft: '5px', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
        </>
    );
};

export default FilterControls;