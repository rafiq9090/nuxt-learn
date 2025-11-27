<script setup lang="ts">
// 1. Import the composable (it's often auto-imported, but good practice to show)
import { useRoute } from 'vue-router'; 
import Products from '../products.vue';

// 2. Get the current route object
const route = useRoute();

// 3. Access the dynamic parameter (the key matches the file name: [id])
const productId = route.params.id;

// 4. Use useFetch to get data based on the ID
const { data: product, pending, error } = await useFetch(
  `https://fakestoreapi.com/products/${productId}`
);


</script>

<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-4">Product Details: {{ productId }}</h1>

    <div v-if="pending">Loading product data...</div>
    <div v-else-if="error">Error: Could not load product.</div>
    
    <div v-else-if="product">
      <h2 class="text-2xl text-indigo-600">{{ Products.title }}</h2>
      <p class="text-xl mt-2">${{ Products.price.toFixed(2) }}</p>
      <img :src="Products.image" :alt="Products.title" class="w-40 h-40 object-contain my-4" />
      <p>{{ Products.description }}</p>
    </div>

    <div v-else>Product not found.</div>
  </div>
</template>