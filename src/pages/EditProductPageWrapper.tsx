import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';

const EditProductPageWrapper: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const productToEdit = useProducts().products.find(p => p.id === Number(id));
    if (!productToEdit) return <Navigate to="/" replace />; 
    
    return <ProductForm initialData={productToEdit} />;
};

export default EditProductPageWrapper;