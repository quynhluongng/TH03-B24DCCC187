
import { ProductFormData, FormErrors } from '../types/productTypes'; 

export const validateProduct = (data: ProductFormData): FormErrors => { 
    const errors: FormErrors = {};
    if (!data.name || data.name.trim() === '') {
        errors.name = 'Tên sản phẩm không được để trống.';
    }


    if (!data.category) { 
        errors.category = 'Vui lòng chọn một danh mục.';
    }
    

    if (data.price <= 0 || isNaN(data.price)) {
        errors.price = 'Giá phải là số dương.';
    }

    
    if (data.stock < 0 || isNaN(data.stock)) {
        errors.stock = 'Số lượng không hợp lệ.';
    }
    
    if (!data.description || data.description.trim().length < 10) {
        errors.description = 'Mô tả cần ít nhất 10 ký tự.';
    }

    return errors;
};