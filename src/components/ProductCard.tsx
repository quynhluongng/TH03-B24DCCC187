import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/productTypes';

interface ProductCardProps {
    product: Product;
    onDelete: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete }) => (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
        <h3>{product.name}</h3>
        <p>Giá: **{product.price.toLocaleString('vi-VN')}** VNĐ | Kho: {product.stock}</p>
        <Link to={`/products/${product.id}`}>Chi tiết</Link> | 
        <Link to={`/edit/${product.id}`}>Sửa</Link> | 
        <button onClick={() => onDelete(product.id)} style={{ color: 'red' }}>Xóa</button>
    </div>
);

export default ProductCard;