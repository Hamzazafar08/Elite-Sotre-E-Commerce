import { createApi } from '@reduxjs/toolkit/query/react';
import { mockBaseQuery } from './baseApi';
import { Cart, CartItem } from '../../types';

export const cartApi = createApi({
  reducerPath: 'cartApi',
  baseQuery: mockBaseQuery,
  tagTypes: ['Cart'],
  endpoints: (builder) => ({
    getCart: builder.query<Cart, void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Mock server-side cart - in production this would be from your database
        const mockCart: Cart = {
          items: [],
          total: 0,
          itemCount: 0,
        };
        
        return { data: mockCart };
      },
      providesTags: ['Cart'],
    }),
    
    addToCart: builder.mutation<Cart, { itemId: string; quantity: number }>({
      queryFn: async ({ itemId, quantity }) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Mock response - in production this would update the server cart
        return { 
          data: { 
            items: [], 
            total: 0, 
            itemCount: 0 
          } 
        };
      },
      invalidatesTags: ['Cart'],
    }),
    
    updateCartItem: builder.mutation<Cart, { itemId: string; quantity: number }>({
      queryFn: async ({ itemId, quantity }) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        
        return { 
          data: { 
            items: [], 
            total: 0, 
            itemCount: 0 
          } 
        };
      },
      invalidatesTags: ['Cart'],
    }),
    
    removeCartItem: builder.mutation<Cart, string>({
      queryFn: async (itemId) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        
        return { 
          data: { 
            items: [], 
            total: 0, 
            itemCount: 0 
          } 
        };
      },
      invalidatesTags: ['Cart'],
    }),
    
    clearCart: builder.mutation<void, void>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        return { data: undefined };
      },
      invalidatesTags: ['Cart'],
    }),
    
    mergeCart: builder.mutation<Cart, { items: CartItem[] }>({
      queryFn: async ({ items }) => {
        await new Promise(resolve => setTimeout(resolve, 400));
        
        // Mock merge logic - in production this would merge anonymous and server carts
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        
        return { 
          data: { 
            items, 
            total, 
            itemCount 
          } 
        };
      },
      invalidatesTags: ['Cart'],
    }),
  }),
});

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useUpdateCartItemMutation,
  useRemoveCartItemMutation,
  useClearCartMutation,
  useMergeCartMutation,
} = cartApi;