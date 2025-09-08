import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../index';

// Mock API base URL - in production this would be your actual API
const API_BASE_URL = '/api';

export const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    
    headers.set('content-type', 'application/json');
    return headers;
  },
});

// Mock API responses - in production, remove this and use real API
const mockApiDelay = () => new Promise(resolve => setTimeout(resolve, 800));

export const mockBaseQuery: typeof baseQuery = async (args, api, extraOptions) => {
  await mockApiDelay();
  
  // Mock authentication responses
  if (typeof args === 'string' || args.url) {
    const url = typeof args === 'string' ? args : args.url;
    
    if (url.includes('/auth/login')) {
      const body = typeof args !== 'string' ? args.body as any : {};
      return {
        data: {
          accessToken: 'mock-access-token-' + Date.now(),
          user: {
            id: '1',
            name: 'John Doe',
            email: body.email,
            role: body.email === 'admin@example.com' ? 'admin' : 'user'
          }
        }
      };
    }
    
    if (url.includes('/auth/signup')) {
      const body = typeof args !== 'string' ? args.body as any : {};
      return {
        data: {
          accessToken: 'mock-access-token-' + Date.now(),
          user: {
            id: Date.now().toString(),
            name: body.name,
            email: body.email,
            role: 'user'
          }
        }
      };
    }
  }
  
  return baseQuery(args, api, extraOptions);
};