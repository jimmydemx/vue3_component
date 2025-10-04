import { defineStore } from 'pinia';

// 1. Define the store
export const useCounterStore = defineStore('counter', {
  // 2. State: The data of your store
  state: () => ({
    count: 0,
    name: 'Eduardo',
  }),
  // 3. Getters: Computed properties for your store
  getters: {
    doubleCount: (state) => state.count * 2,
  },
  // 4. Actions: Methods to change the state
  actions: {
    increment() {
      this.count++;
    },
    randomizeCounter() {
      this.count = Math.round(100 * Math.random());
    },
  },
});


