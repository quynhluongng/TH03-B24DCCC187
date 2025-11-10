import React, { useState, useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import { ProductCategory } from '../types/productTypes';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import FilterControls from '../components/FilterControls';
import Pagination from '../components/Pagination';

const PRODUCTS_PER_PAGE = 6;

const HomePage: React.FC = () => {
    const { products, deleteProduct } = useProducts();
    
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState<ProductCategory | ''>('');
    const [minPrice, setMinPrice] = useState<number>(0);
    const [maxPrice, setMaxPrice] = useState<number>(Infinity);
    const [currentPage, setCurrentPage] = useState(1);

    
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = filterCategory === '' || product.category === filterCategory;
            const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [products, searchTerm, filterCategory, minPrice, maxPrice]);


    const totalItems = filteredProducts.length;
    const totalPages = Math.ceil(totalItems / PRODUCTS_PER_PAGE);

    const currentProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
        return filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
    }, [filteredProducts, currentPage]);


    const handleFilterChange = (setter: React.Dispatch<React.SetStateAction<any>>, value: any) => {
        setter(value);
        setCurrentPage(1); 
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>🏡 Quản Lý Sản Phẩm</h1>
            <Link to="/add" style={{ padding: '10px 20px', backgroundColor: 'green', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>+ Thêm Sản Phẩm</Link>
            <hr style={{ margin: '20px 0' }}/>

        
            <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
                <SearchBar 
                    searchTerm={searchTerm} 
                    onSearchChange={(value) => handleFilterChange(setSearchTerm, value)} 
                />
                <FilterControls
                    filterCategory={filterCategory}
                    onCategoryChange={(value) => handleFilterChange(setFilterCategory, value)}
                    minPrice={minPrice}
                    onMinPriceChange={(value) => handleFilterChange(setMinPrice, value)}
                    maxPrice={maxPrice}
                    onMaxPriceChange={(value) => handleFilterChange(setMaxPrice, value)}
                />
            </div>

        
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {currentProducts.length > 0 ? (
                    currentProducts.map(product => <ProductCard key={product.id} product={product} onDelete={deleteProduct} />)
                ) : (<p style={{ gridColumn: 'span 3' }}>Không tìm thấy sản phẩm nào.</p>)}
            </div>

        
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                onPageChange={setCurrentPage}
            />
        </div>
    );
};
export default HomePage;