import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateProductMutation, useUpdateProductMutation } from '../../store/services/productsApi';
import { useAppDispatch } from '../../hooks/redux';
import { addToast } from '../../store/slices/uiSlice';
import { productSchema, ProductFormData } from '../../utils/validation';
import { Product } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface ProductFormProps {
  product?: Product | null;
  onSuccess: () => void;
}

const CATEGORIES = [
  'Electronics',
  'Furniture',
  'Home & Garden',
  'Food & Beverage',
  'Clothing',
  'Sports',
  'Books',
];

export const ProductForm: React.FC<ProductFormProps> = ({ product, onSuccess }) => {
  const dispatch = useAppDispatch();
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: product ? {
      name: product.name,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      category: product.category,
      image: product.image,
      stockCount: product.stockCount,
    } : undefined,
  });

  const isEditing = !!product;
  const isLoading = isCreating || isUpdating;

  const onSubmit = async (data: ProductFormData) => {
    try {
      if (isEditing) {
        await updateProduct({
          id: product.id,
          updates: {
            ...data,
            inStock: data.stockCount > 0,
            images: [data.image], // Simple implementation - use single image
            rating: product.rating,
            reviewCount: product.reviewCount,
            tags: [],
          },
        }).unwrap();

        dispatch(addToast({
          message: 'Product updated successfully',
          type: 'success',
        }));
      } else {
        await createProduct({
          ...data,
          inStock: data.stockCount > 0,
          images: [data.image],
          rating: 0,
          reviewCount: 0,
          tags: [],
        }).unwrap();

        dispatch(addToast({
          message: 'Product created successfully',
          type: 'success',
        }));
      }

      onSuccess();
    } catch (error: any) {
      dispatch(addToast({
        message: error?.data?.message || `Failed to ${isEditing ? 'update' : 'create'} product`,
        type: 'error',
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <Input
            label="Product Name"
            placeholder="Enter product name"
            {...register('name')}
            error={errors.name?.message}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category
          </label>
          <select
            {...register('category')}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-sm text-red-600 dark:text-red-400 mt-1">
              {errors.category.message}
            </p>
          )}
        </div>

        <div>
          <Input
            label="Stock Count"
            type="number"
            min="0"
            placeholder="0"
            {...register('stockCount', { valueAsNumber: true })}
            error={errors.stockCount?.message}
          />
        </div>

        <div>
          <Input
            label="Price ($)"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            {...register('price', { valueAsNumber: true })}
            error={errors.price?.message}
          />
        </div>

        <div>
          <Input
            label="Original Price ($) - Optional"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            {...register('originalPrice', { 
              setValueAs: (value) => value === '' ? undefined : Number(value)
            })}
            error={errors.originalPrice?.message}
          />
        </div>

        <div className="md:col-span-2">
          <Input
            label="Image URL"
            placeholder="https://example.com/image.jpg"
            {...register('image')}
            error={errors.image?.message}
            helperText="Enter a direct URL to the product image"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description
          </label>
          <textarea
            {...register('description')}
            rows={4}
            placeholder="Enter product description"
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          />
          {errors.description && (
            <p className="text-sm text-red-600 dark:text-red-400 mt-1">
              {errors.description.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
        <Button type="button" variant="outline" onClick={onSuccess}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {isEditing ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
};