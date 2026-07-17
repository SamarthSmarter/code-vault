import { createRouter, createWebHistory } from 'vue-router'; import VaultView from '../views/VaultView.vue'; export const router = createRouter({ history: createWebHistory(), routes: [{ path: '/', component: VaultView }] });

// Route highlight
