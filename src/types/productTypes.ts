
export type ProductCategory = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface Product {
    id: number;
    name: string;
    category: ProductCategory;
    price: number;
    stock: number;
    description: string;
}
export type ProductFormData = Omit<Product, 'id'>; 

export interface ProductContextValue {
    products: Product[];
    addProduct: (product: ProductFormData) => void; // Nhận ProductFormData
    updateProduct: (product: Product) => void;
    deleteProduct: (id: number) => void;
}

export type ProductAction = 
    | { type: 'ADD_PRODUCT'; payload: ProductFormData } // Payload là ProductFormData
    | { type: 'UPDATE_PRODUCT'; payload: Product }
    | { type: 'DELETE_PRODUCT'; payload: { id: number } };

export interface FormErrors {
    name?: string;
    price?: string;
    stock?: string;
    category?: string;
    description?: string; // Thêm description vào lỗi form
}