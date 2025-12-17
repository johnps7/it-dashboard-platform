import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// PrimeVue Configuration
import PrimeVue from 'primevue/config';
import Aura from '@primevue/themes/aura';
import 'primeicons/primeicons.css';

// 1. IMPORTAR EL SERVICIO DE TOAST (NUEVO)
import ToastService from 'primevue/toastservice'; 

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Configuración de PrimeVue
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.fake-dark-selector',
        }
    }
});

// 2. USAR EL SERVICIO DE TOAST (NUEVO)
app.use(ToastService); 

app.mount('#app')