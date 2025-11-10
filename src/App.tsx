// src/App.tsx

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import HomePage from './pages/HomePage';
import AddProductPage from './pages/AddProductPage';
import EditProductPageWrapper from './pages/EditProductPageWrapper';
import ProductDetailPage from './pages/ProductDetailPage';

const App: React.FC = () => {
    return (
        // 1. Phải có BrowserRouter bao bọc toàn bộ ứng dụng
        <BrowserRouter>
            <ProductProvider>
                <div className="App" style={{ padding: '20px' }}>
                    <h1>Hệ Thống Quản Lý Sản Phẩm</h1>
                    {/* 2. Đảm bảo Routes được thiết lập đúng */}
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/add" element={<AddProductPage />} />
                        <Route path="/edit/:id" element={<EditProductPageWrapper />} />
                        <Route path="/products/:id" element={<ProductDetailPage />} />
                        <Route path="*" element={<h2>404 - Không tìm thấy trang</h2>} />
                    </Routes>
                </div>
            </ProductProvider>
        </BrowserRouter>
    );
};
export default App;