import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const product = useProducts().products.find(p => p.id === Number(id));

    if (!product) return (
      <div style={{ padding: '20px' }}><p>Không tìm thấy sản phẩm.</p><Link to="/">← Quay về Trang Chủ</Link></div>
    );
    return (
        <div style={{ padding: '20px' }}>
            <Link to="/">← Quay về Trang Chủ</Link>
            <h1>Chi Tiết: {product.name}</h1>
            <p>**ID:** {product.id} | **Danh Mục:** {product.category}</p>
            <p>**Giá:** {product.price.toLocaleString('vi-VN')} VNĐ | **Tồn kho:** {product.stock}</p>
            <p>**Mô Tả:** {product.description}</p>
            <Link to={`/edit/${product.id}`} style={{ display: 'inline-block', marginTop: '20px', padding: '10px', backgroundColor: 'lightblue' }}>Chỉnh Sửa</Link>
        </div>
    );
};

export default ProductDetailPage;