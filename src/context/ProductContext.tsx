
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product, ProductContextValue, ProductFormData } from '../types/productTypes';
import { productReducer } from './ProductReducer'; 

const initialProducts: Product[] = [
    { id: 1, name: 'iPhone 15', category: 'Điện tử', price: 25000000, stock: 15, description: 'Điện thoại thông minh mới nhất.' },
    { id: 2, name: 'Áo phông Basic', category: 'Quần áo', price: 350000, stock: 50, description: 'Áo phông cotton thoáng mát.' },
];

const ProductContext = createContext<ProductContextValue | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [products, dispatch] = useReducer(productReducer, initialProducts);


    const addProduct = (formData: ProductFormData) => {
        dispatch({ type: 'ADD_PRODUCT', payload: formData });
    };

    const updateProduct = (product: Product) => {
        dispatch({ type: 'UPDATE_PRODUCT', payload: product });
    };

    const deleteProduct = (id: number) => {
        dispatch({ type: 'DELETE_PRODUCT', payload: { id } });
    };

    const contextValue: ProductContextValue = {
        products,
        addProduct,
        updateProduct,
        deleteProduct,
    };

    return (
        <ProductContext.Provider value={contextValue}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (context === undefined) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
};