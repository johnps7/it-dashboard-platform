<script setup>
</script>

<template>
    <div class="flex flex-col items-center justify-center h-full text-center p-10">
        <div class="bg-white p-10 rounded-xl shadow-sm border border-gray-200">
            <i class="pi pi-briefcase text-6xl text-gray-300 mb-4"></i>
            <h2 class="text-2xl font-bold text-gray-800">Sección en Desarrollo</h2>
            <p class="text-gray-500 mt-2 max-w-md">
                Esta funcionalidad ({{ $route.name }}) está planificada en la hoja de ruta del proyecto.
            </p>
        </div>
    </div>
</template>