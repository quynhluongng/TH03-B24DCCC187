import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { Product, ProductCategory, FormErrors } from '../types/productTypes';
import { validateProduct } from '../utils/validation'; // ⬅️ IMPORT HÀM VALIDATION MỚI

type FormData = Omit<Product, 'id'>;
interface ProductFormProps { initialData?: Product; }

const CATEGORIES: ProductCategory[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];
const defaultFormData: FormData = { name: '', category: 'Điện tử', price: 0, stock: 0, description: '', };

const ProductForm: React.FC<ProductFormProps> = ({ initialData }) => {
  const { addProduct, updateProduct } = useProducts();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (initialData) {
      const { id, ...dataWithoutId } = initialData;
      setFormData(dataWithoutId);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const isNumeric = name === 'price' || name === 'stock';
    setFormData(prev => ({ ...prev, [name]: isNumeric ? Number(value) : value, }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateProduct(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return; 

    if (initialData) {
      updateProduct({ ...formData, id: initialData.id }); 
    } else {
      addProduct(formData); 
    }
    
    navigate('/'); 
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>{initialData ? '✍️ Chỉnh Sửa Sản Phẩm' : '➕ Thêm Sản Phẩm Mới'}</h2>
      <form onSubmit={handleSubmit}>
        
        <div><label>Tên SP:</label><input type="text" name="name" value={formData.name} onChange={handleChange} />{errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}</div>
        <div><label>Danh Mục:</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="" disabled>-- Chọn danh mục --</option>
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          {errors.category && <p style={{ color: 'red' }}>{errors.category}</p>}
        </div>
        <div><label>Giá (VNĐ):</label><input type="number" name="price" value={formData.price} onChange={handleChange} />{errors.price && <p style={{ color: 'red' }}>{errors.price}</p>}</div>
        <div><label>Số Lượng:</label><input type="number" name="stock" value={formData.stock} onChange={handleChange} />{errors.stock && <p style={{ color: 'red' }}>{errors.stock}</p>}</div>
        <div><label>Mô Tả:</label><textarea name="description" value={formData.description} onChange={handleChange} /></div>

        <button type="submit" style={{ marginTop: '15px' }}>{initialData ? 'Cập Nhật' : 'Thêm Sản Phẩm'}</button>
      </form>
    </div>
  );
};
export default ProductForm;