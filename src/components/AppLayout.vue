<script setup>
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import Avatar from 'primevue/avatar';

const router = useRouter();
const route = useRoute();

// MENU ACTUALIZADO: Requerimientos de tu Jefe
const menuItems = [
    { label: 'Dashboard', icon: 'pi pi-chart-pie', route: '/dashboard/home' },
    { label: 'Inventario IT', icon: 'pi pi-desktop', route: '/dashboard/inventory' }, // La CMDB
    { label: 'Revisión Trimestral', icon: 'pi pi-calendar-times', route: '/dashboard/audit' }, // Control Manual
    { label: 'Almacén / Repuestos', icon: 'pi pi-box', route: '/dashboard/warehouse' }, // Stock
    { label: 'Incidencias', icon: 'pi pi-ticket', route: '/dashboard/tickets' }, // Ticketing
    { label: 'Informes ESET', icon: 'pi pi-shield', route: '/dashboard/reports' }, // Integración ESET
];

const logout = () => {
    router.push('/');
};

// Título dinámico según la ruta actual
const currentTitle = computed(() => {
    const activeItem = menuItems.find(item => item.route === route.path);
    return activeItem ? activeItem.label : 'Plataforma IT';
});
</script>

<template>
  <div class="flex h-screen bg-delta-bg font-sans text-sm">
    <aside class="w-64 bg-white flex flex-col border-r border-gray-200">
        <div class="h-16 flex items-center px-6 border-b border-gray-100">
             <h1 class="text-xl font-bold text-black tracking-tight">IT MANAGER</h1> 
        </div>

        <nav class="flex-1 py-6 px-3 space-y-1">
            <router-link 
            v-for="item in menuItems" 
            :key="item.route" 
            :to="item.route"
            class="flex items-center gap-3 px-4 py-3 rounded-full transition-colors text-gray-500 hover:bg-gray-100 font-medium"
            :class="{ 'bg-gray-200 text-gray-900 font-bold': route.path === item.route }"
            >
            <i :class="item.icon" style="font-size: 1.1rem"></i>
            <span>{{ item.label }}</span>
            </router-link>
        </nav>

        <div class="p-4">
            <button @click="logout" class="flex items-center gap-2 text-gray-500 hover:text-red-600 px-4 py-2 w-full transition-colors">
                <i class="pi pi-sign-out"></i> Salir
            </button>
        </div>
    </aside>

    <div class="flex-1 flex flex-col overflow-hidden">
        <header class="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
            <h2 class="text-lg font-bold text-gray-800">{{ currentTitle }}</h2>
            
            <div class="flex items-center gap-4">
                <i class="pi pi-bell text-gray-500 text-lg cursor-pointer hover:text-gray-700"></i>
                <div class="text-right hidden md:block">
                    <p class="text-xs font-bold text-gray-800">Admin IT</p>
                    <p class="text-xs text-gray-500">Departamento Técnico</p>
                </div>
                <Avatar label="IT" class="bg-delta-primary text-white" shape="circle" />
            </div>
        </header>

        <main class="flex-1 overflow-auto p-6">
            <router-view></router-view>
        </main>
    </div>
  </div>
</template>