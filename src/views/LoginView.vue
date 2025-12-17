<script setup>
import { useRouter } from 'vue-router';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';

const router = useRouter();
const login = () => {
    // Aquí iría la lógica real. Simulamos éxito.
    router.push('/dashboard');
};
</script>

<template>
  <div class="flex items-center justify-center h-screen bg-delta-blue">
    <div class="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
      <h2 class="text-3xl font-bold text-center text-gray-800 mb-2">Bienvenido</h2>
      <p class="text-center text-gray-500 mb-8">Gestión de Activos IT</p>
      
      <div class="space-y-4">
        <div class="flex flex-col gap-2">
            <label class="font-semibold text-gray-700">Email Corporativo</label>
            <InputText type="email" placeholder="usuario@empresa.com" class="w-full" />
        </div>
        <div class="flex flex-col gap-2">
            <label class="font-semibold text-gray-700">Contraseña</label>
            <InputText type="password" placeholder="••••••••" class="w-full" />
        </div>
        <Button label="Iniciar Sesión" @click="login" class="w-full mt-4" severity="info" />
      </div>
    </div>
  </div>
</template>