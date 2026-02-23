<template>
  <div class="p-4">
    <h1>{{ $t('title') }}</h1>

    <!-- Языки -->
    <button @click="setLocale('ru')">RU</button>
    <button @click="setLocale('en')">EN</button>

    <!-- Темная тема -->
    <h1 class="p-4 bg-white dark:bg-gray-900 text-black dark:text-white">
      Hello world
    </h1>

    <h2>Color mode: {{ colorMode }}</h2>

    <select v-model="colorMode.value">
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>

    <h1 class="font-heading text-3xl">Title</h1>
    <p class="font-sans">Text</p>

    <Button variant="default">Click me</Button>

    <div class="chart-wrapper">
      <LineChart
        :data="data"
        :categories="categories"
        :height="300"
        :xFormatter="xFormatter"
        xLabel="Month"
        yLabel="Amount"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { LineChart } from 'vue-chrts';
definePageMeta({
  colorMode: 'light',
})

const { setLocale } = useI18n()

const colorMode = useColorMode()





const data = [
  { month: 'Jan', sales: 100, profit: 50 },
  { month: 'Feb', sales: 120, profit: 55 },
  { month: 'Mar', sales: 180, profit: 80 },
  { month: 'Apr', sales: 110, profit: 40 },
  { month: 'May', sales: 90, profit: 30 },
];

const categories = {
  sales: {
    name: 'Sales',
    color: '#3b82f6'
  },
  profit: {
    name: 'Profit',
    color: '#10b981'
  }
};

const xFormatter = (i) => data[i]?.month;
</script>

<style>
</style>