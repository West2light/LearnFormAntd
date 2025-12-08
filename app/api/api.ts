import axios from 'axios';
const API_BASE_URL='http://localhost:3001/';
import { Product } from '../constants/IProduct';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

export const productApi = {
    getAll : async() : Promise<Product[]> => {
        const response = await apiClient.get<Product[]>('/products');
        return response.data;
    },

    getById : async(id: number) : Promise<Product> => {
        const response = await apiClient.get<Product>(`/products/${id}`);
        return response.data;
    },

    create : async(product: Omit<Product, 'id'>) : Promise<Product> => {
        const response = await apiClient.post<Product>('products', product);
        return response.data;
    },
    
    update: async(id: number, product: Partial<Product>) : Promise<Product> => {
        const response = await apiClient.put<Product>(`/products/${id}`, product);  
        return response.data;
    },
    delete: async(id: number) : Promise<void> => {
        await apiClient.delete<void>(`/products/${id}`);
    },
};