<script setup lang="ts">
import type { Product } from '~/Types/Product';
import { useProducts } from '~/composables/api/useProducts';

//   const productApiUrl = 'https://fakestoreapi.com/products'
//   const { data: products, pending, error } = await useFetch<Product[]>(productApiUrl)

const { data: products, pending, error } = await useProducts();
if(error.value){
  console.error('Error fetching products:', error.value);
}
</script>

<template>
  <div style="padding: 20px;">
    <h1 class="text-3xl font-bold mb-6">Products</h1>

    <div v-if="pending" class="text-center">Loading products...</div>
    <div v-else-if="error" class="text-center text-red-500">Error loading products: {{ error.message }}</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div v-for="product in products" :key="product.id" class="border p-4 rounded-lg shadow hover:shadow-lg transition duration-300">
        <img :src="product.image" :alt="product.title" class="w-full h-48 object-contain mb-4" />
        <h2 class="text-lg font-semibold mb-2">{{ product.title }}</h2>
        <p class="text-gray-700 mb-4">{{ product.description}}</p>
        <div class="flex items-center justify-between">{{ product.category   }}</div>
        <div class="font-bold text-xl">$ {{ product.price.toFixed(2) }}</div>
        <div class="">Strok:{{ product.rating.count  }}</div>
      </div>
    </div>
  </div>
</template>