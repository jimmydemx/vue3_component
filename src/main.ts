import { createApp } from 'vue';
// import './style.css';
import App from './App.vue';
import { createPinia } from 'pinia';
import { localStorageSync } from './component-talk/pinia/localStorage';
import './styles/index.css';

const pinia = createPinia();
pinia.use(localStorageSync);
const app = createApp(App);
app.use(pinia);
app.mount('#app');
