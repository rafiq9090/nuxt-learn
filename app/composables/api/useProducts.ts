import type { Product } from '~/Types/Product';

const productApiUrl = 'https://fakestoreapi.com/products';

export const useProducts = () => {
  const result =  useFetch<Product[]>(productApiUrl);
  return result;
};