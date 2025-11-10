
import { Product, ProductAction } from '../types/productTypes'; 

export const productReducer = (state: Product[], action: ProductAction): Product[] => {
    switch (action.type) {
        case 'ADD_PRODUCT':
        
            const maxId = state.length > 0 ? Math.max(...state.map(p => p.id)) : 0;
            
        
            const newProduct: Product = {
                id: maxId + 1, 
                ...action.payload, 
            } as Product;

            return [...state, newProduct];

        case 'UPDATE_PRODUCT':
        
            return state.map(product =>
                product.id === action.payload.id ? action.payload : product
            );

        case 'DELETE_PRODUCT':
        
            return state.filter(product => product.id !== action.payload.id);

        default:
            return state;
    }
};