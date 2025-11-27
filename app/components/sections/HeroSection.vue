<template>
  <div style="padding: 50px; text-align: center; background-color: #f0f0f0;">
    
    <h1 class="text-4xl font-bold mb-4">{{ title }}</h1>
    <p>{{ description }}</p>
    <button class="mt-6 bg-indigo-500 text-white p-3 rounded-lg hover:bg-indigo-700 transition duration-300">
      Get Started
    </button>
    
  </div>
</template>

<script setup lang="ts">
    defineProps({
        title:String,
        description:String
    })
</script>