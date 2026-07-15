import { defineStore } from 'pinia'; export const useSnippetStore = defineStore('snippets', { state: () => ({ list: [] }), actions: { fetchSnippets() { this.list = [{ id: 1, title: 'Express Middleware' }]; } } });

// Tag filter
