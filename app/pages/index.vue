<script setup lang="ts">

  import { formatDate as dateFormat } from '~/utils/dateFormat';
  import { formartTime as timeFormat } from '~/utils/timeFormat';
  const heroData = useHeroContent(); 
  const currentDate = new Date().toLocaleDateString();
  const currentTime = new Date().toLocaleTimeString();
  
  const formatDate = dateFormat(currentDate);



</script>
<template>
  <div>
    <h2 class="text-xl text-gray-600 mb-4">Today's Date: {{ formatDate }}</h2>
    <h2 class="text-xl text-gray-600 mb-4">Current Time: {{ currentTime }}</h2>
    <sections-HeroSection 
      :title="heroData.title"
      :description="heroData.description"
    />
    
  </div>
</template>
