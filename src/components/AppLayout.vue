<script setup>
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import Avatar from 'primevue/avatar';

const router = useRouter();
const route = useRoute();

const mobileMenuOpen = ref(false); // Estado para abrir/cerrar menú en móvil

// Al hacer clic en un link en móvil, cerramos el menú automáticamente
const handleNavigation = (path) => {
    mobileMenuOpen.value = false;
    router.push(path);
};

const menuItems = [
    { label: 'Dashboard', icon: 'pi pi-chart-pie', route: '/dashboard/home' },
    { label: 'Inventario IT', icon: 'pi pi-desktop', route: '/dashboard/inventory' },
    { label: 'Revisión Trimestral', icon: 'pi pi-calendar-times', route: '/dashboard/audit' },
    { label: 'Almacén / Repuestos', icon: 'pi pi-box', route: '/dashboard/warehouse' },
    { label: 'Incidencias', icon: 'pi pi-ticket', route: '/dashboard/tickets' },
    { label: 'Informes ESET', icon: 'pi pi-shield', route: '/dashboard/reports' },
];

const logout = () => {
    router.push('/');
};

const currentTitle = computed(() => {
    const activeItem = menuItems.find(item => item.route === route.path);
    return activeItem ? activeItem.label : 'Plataforma IT';
});
</script>

<template>
  <div class="flex h-screen bg-delta-bg font-sans text-sm relative overflow-hidden">
    
    <div 
        v-if="mobileMenuOpen" 
        class="fixed inset-0 bg-black/50 z-20 md:hidden glass"
        @click="mobileMenuOpen = false"
    ></div>

    <aside 
        class="w-64 bg-white flex flex-col border-r border-gray-200 fixed inset-y-0 left-0 z-30 transition-transform duration-300 ease-in-out md:relative md:translate-x-0"
        :class="mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'"
    >
        <div class="h-16 flex items-center px-6 border-b border-gray-100 justify-between">
             <h1 class="text-xl font-bold text-black tracking-tight">IT MANAGER</h1>
             <button @click="mobileMenuOpen = false" class="md:hidden text-gray-500">
                <i class="pi pi-times"></i>
             </button>
        </div>

        <nav class="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
            <a 
                v-for="item in menuItems" 
                :key="item.route" 
                @click="handleNavigation(item.route)"
                class="flex items-center gap-3 px-4 py-3 rounded-full transition-colors cursor-pointer hover:bg-gray-100 font-medium text-gray-500"
                :class="{ 'bg-gray-200 text-gray-900 font-bold': route.path === item.route }"
            >
                <i :class="item.icon" style="font-size: 1.1rem"></i>
                <span>{{ item.label }}</span>
            </a>
        </nav>

        <div class="p-4 border-t border-gray-100">
            <button @click="logout" class="flex items-center gap-2 text-gray-500 hover:text-red-600 px-4 py-2 w-full transition-colors">
                <i class="pi pi-sign-out"></i> Salir
            </button>
        </div>
    </aside>

    <div class="flex-1 flex flex-col h-full overflow-hidden w-full">
        <header class="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 shadow-sm z-10 shrink-0">
            
            <div class="flex items-center gap-4">
                <button @click="mobileMenuOpen = true" class="md:hidden text-gray-600 text-xl focus:outline-none">
                    <i class="pi pi-bars"></i>
                </button>
                <h2 class="text-lg font-bold text-gray-800 truncate">{{ currentTitle }}</h2>
            </div>
            
            <div class="flex items-center gap-3 md:gap-4">
                <i class="pi pi-bell text-gray-500 text-lg cursor-pointer hover:text-gray-700"></i>
                <div class="text-right hidden md:block">
                    <p class="text-xs font-bold text-gray-800">Admin IT</p>
                    <p class="text-xs text-gray-500">Dpto. Técnico</p>
                </div>
                <Avatar label="IT" class="bg-delta-primary text-white" shape="circle" />
            </div>
        </header>

        <main class="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 bg-delta-bg">
            <router-view></router-view>
        </main>
    </div>
  </div>
</template>