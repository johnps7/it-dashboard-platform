<script setup>
import { ref, onMounted } from "vue";
import Chart from 'primevue/chart';
import Card from 'primevue/card';

// Datos simulados para las gráficas
const chartData = ref();
const chartOptions = ref();

onMounted(() => {
    chartData.value = {
        labels: ['En Uso', 'Stock', 'Averiado', 'Baja'],
        datasets: [
            {
                data: [150, 30, 12, 5],
                backgroundColor: ['#10B981', '#3B82F6', '#EF4444', '#6B7280'],
                hoverBackgroundColor: ['#059669', '#2563EB', '#DC2626', '#4B5563']
            }
        ]
    };
    chartOptions.value = {
        plugins: { legend: { labels: { usePointStyle: true } } }
    };
});
</script>

<template>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xl">
                <i class="pi pi-desktop"></i>
            </div>
            <div>
                <p class="text-gray-500 text-xs uppercase font-bold">Total Activos</p>
                <p class="text-2xl font-bold text-gray-800">197</p>
            </div>
        </div>
        <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xl">
                <i class="pi pi-check-circle"></i>
            </div>
            <div>
                <p class="text-gray-500 text-xs uppercase font-bold">Confirmados Q1</p>
                <p class="text-2xl font-bold text-gray-800">85%</p>
            </div>
        </div>
        <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-xl">
                <i class="pi pi-exclamation-triangle"></i>
            </div>
            <div>
                <p class="text-gray-500 text-xs uppercase font-bold">Sin Agente ESET</p>
                <p class="text-2xl font-bold text-gray-800">12</p>
            </div>
        </div>
        <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-xl">
                <i class="pi pi-ticket"></i>
            </div>
            <div>
                <p class="text-gray-500 text-xs uppercase font-bold">Tickets Abiertos</p>
                <p class="text-2xl font-bold text-gray-800">5</p>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 class="font-bold text-gray-700 mb-4">Estado del Parque</h3>
            <div class="flex justify-center h-64">
                <Chart type="doughnut" :data="chartData" :options="chartOptions" class="w-full md:w-80" />
            </div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 class="font-bold text-gray-700 mb-4">Acciones Pendientes</h3>
            <ul class="space-y-3">
                <li class="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-100">
                    <div class="flex items-center gap-3">
                        <i class="pi pi-box text-orange-500"></i>
                        <span class="text-sm">Reponer stock de Cables HDMI</span>
                    </div>
                    <button class="text-xs font-bold text-blue-600">Ver</button>
                </li>
                <li class="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-100">
                    <div class="flex items-center gap-3">
                        <i class="pi pi-user text-red-500"></i>
                        <span class="text-sm">3 usuarios no han confirmado ubicación</span>
                    </div>
                    <button class="text-xs font-bold text-blue-600">Reclamar</button>
                </li>
            </ul>
        </div>
    </div>
</template>