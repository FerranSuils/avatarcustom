<script setup lang="ts">
import DefaultTheme from 'vitepress/theme-without-fonts';
import SuilsFooter from './components/SuilsFooter.vue';

const { Layout } = DefaultTheme;
</script>

<template>
  <Layout>
    <template #layout-bottom>
      <SuilsFooter />
    </template>
  </Layout>
</template>
