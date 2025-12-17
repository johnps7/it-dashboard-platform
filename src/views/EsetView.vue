<script setup>
import { ref } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Button from 'primevue/button';
import FileUpload from 'primevue/fileupload';
import Tag from 'primevue/tag';

// Mock Data: Resultado tras "importar" el CSV
const esetData = ref([
    { device: 'PC-001', user: 'Juan Perez', last_seen: 'Hoy', os: 'Windows 11', protection: 'Protegido' },
    { device: 'PC-045', user: 'Maria Garcia', last_seen: 'Hace 35 días', os: 'Windows 10', protection: 'Riesgo' },
    { device: 'PC-099', user: 'Almacén', last_seen: 'Hace 120 días', os: 'Windows 10', protection: 'Desconectado' },
]);

const onUpload = () => {
    // Aquí iría la lógica real de leer el CSV
    alert("Simulación: CSV procesado y base de datos actualizada.");
};

const getProtectionSeverity = (status) => {
    if (status === 'Protegido') return 'success';
    if (status === 'Riesgo') return 'warning';
    return 'danger'; // Desconectado
};
</script>

<template>
    <div>
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-xl font-bold text-gray-800">Integración ESET Protect</h1>
            <Button label="Sincronizar API" icon="pi pi-refresh" severity="secondary" text />
        </div>

        <div class="bg-white p-8 rounded-lg shadow-sm border border-dashed border-gray-300 text-center mb-8 hover:bg-gray-50 transition-colors">
            <i class="pi pi-cloud-upload text-4xl text-delta-primary mb-3"></i>
            <h3 class="text-lg font-bold text-gray-700">Importar Informe CSV de ESET</h3>
            <p class="text-sm text-gray-500 mb-4">Sube el archivo "Computers_Export.csv" para actualizar fechas y versiones.</p>
            <div class="flex justify-center">
                 <Button label="Seleccionar Archivo" icon="pi pi-file" class="bg-delta-primary border-none" @click="onUpload" />
            </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200">
            <div class="p-4 border-b border-gray-100 flex justify-between items-center">
                <span class="font-bold text-gray-700">Análisis de Seguridad y Conexión</span>
                <span class="text-xs text-gray-400">Datos actualizados: Hace 2 min</span>
            </div>
            
            <DataTable :value="esetData" class="p-datatable-sm text-sm">
                <Column field="device" header="DISPOSITIVO" sortable></Column>
                <Column field="user" header="USUARIO ASIGNADO"></Column>
                <Column field="os" header="SISTEMA OP."></Column>
                <Column field="last_seen" header="ÚLTIMA CONEXIÓN" sortable>
                    <template #body="slotProps">
                        <span :class="{'text-red-500 font-bold': slotProps.data.last_seen.includes('días')}">
                            {{ slotProps.data.last_seen }}
                        </span>
                    </template>
                </Column>
                <Column header="ESTADO ESET">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.protection" :severity="getProtectionSeverity(slotProps.data.protection)" />
                    </template>
                </Column>
                <Column header="ACCIÓN">
                    <template #body="slotProps">
                        <Button v-if="slotProps.data.protection === 'Desconectado'" 
                                label="Investigar" size="small" severity="danger" outlined class="text-xs p-1" />
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>
</template>