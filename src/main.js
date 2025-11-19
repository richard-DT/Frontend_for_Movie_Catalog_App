import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { useAuthStore } from './stores/auth';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'notyf/notyf.min.css';

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.use(router);

const auth = useAuthStore();
auth.initialize();

app.mount('#app');


