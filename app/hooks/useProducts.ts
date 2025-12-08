'use client';
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";
import { productApi } from "../api/api";
import { Product } from "../constants/IProduct";
import {message} from 'antd';
import { on } from "events";
export const useProducts = () => {
    const queryClient = useQueryClient();

    const productSQuery = useQuery({
        queryKey: ['products'],
        queryFn: productApi.getAll
    });
    const createMutation = useMutation({
        mutationFn: productApi.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
            message.success('Tạo sản phẩm thành công!', 1);
        },
        onError: (error: Error) => {
            message.error('Tạo sản phẩm thất bại: ' + error.message);
        }   
    });
    const updateMutation = useMutation({
        mutationFn: ({id, product}: {id: number, product: Partial<Product>}) => productApi.update(id, product),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
            message.success('Cập nhật sản phẩm thành công!', 1);
        },
        onError: (error: Error) => {
            message.error('Cập nhật sản phẩm thất bại: ' + error.message);
        }
    });
    const deleteMutation = useMutation({
        mutationFn: (id: number) => productApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
            message.success('Xóa sản phẩm thành công!', 1);
        },
        onError: (error: Error) => {
            message.error('Xóa sản phẩm thất bại: ' + error.message);
        }
    });
    return {
        products : productSQuery.data || [],
        isLoading: productSQuery.isLoading,
        isError: productSQuery.isError,
        error: productSQuery.error,
        createProduct: createMutation.mutate,
        updateProduct: updateMutation.mutate,
        deleteProduct: deleteMutation.mutate,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
    }
}