<script setup>
import { ref } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import ProgressBar from 'primevue/progressbar';
import Button from 'primevue/button';
import Tag from 'primevue/tag';
import Toast from 'primevue/toast';
import { useToast } from 'primevue/usetoast';

const toast = useToast();

// Mock Data: Estado de la campaña Q1 2025
const campaignStats = ref({
    name: 'Revisión Q1 2025',
    total: 120,
    confirmed: 85,
    pending: 35,
    progress: 70 // %
});

// Mock Data: Usuarios pendientes
const pendingAudits = ref([
    { user: 'Carlos Ruiz', department: 'Ventas', asset: 'iPhone 13', last_confirm: '2023-10-01', status: 'Pendiente' },
    { user: 'Ana Lopez', department: 'Marketing', asset: 'MacBook Pro', last_confirm: '2023-09-15', status: 'Pendiente' },
    { user: 'Pedro Gil', department: 'Desarrollo', asset: 'Dell XPS', last_confirm: '2023-10-05', status: 'Discrepancia' },
]);

const sendReminder = () => {
    toast.add({ severity: 'success', summary: 'Correos Enviados', detail: 'Se ha enviado recordatorio a 35 usuarios.', life: 3000 });
};

const getStatusSeverity = (status) => status === 'Discrepancia' ? 'danger' : 'warning';
</script>

<template>
    <Toast />
    <div>
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-xl font-bold text-gray-800">Campaña de Auditoría</h1>
            <div class="flex gap-2">
                <Button label="Cerrar Campaña" severity="secondary" outlined />
                <Button label="Nueva Campaña" icon="pi pi-plus" class="bg-delta-primary border-none" />
            </div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
            <div class="flex justify-between items-end mb-2">
                <div>
                    <h3 class="text-lg font-bold text-gray-800">{{ campaignStats.name }}</h3>
                    <p class="text-sm text-gray-500">Progreso de confirmación de activos por parte de los empleados.</p>
                </div>
                <div class="text-right">
                    <span class="text-2xl font-bold text-delta-primary">{{ campaignStats.progress }}%</span>
                    <span class="text-sm text-gray-400 block">Completado</span>
                </div>
            </div>
            
            <ProgressBar :value="campaignStats.progress" class="h-4 mb-4" :showValue="false" 
                :pt="{ value: { class: 'bg-delta-primary' } }" />

            <div class="flex gap-6 mt-4 pt-4 border-t border-gray-100">
                <div>
                    <span class="block text-xs font-bold text-gray-400 uppercase">Confirmados</span>
                    <span class="text-lg font-bold text-green-600">{{ campaignStats.confirmed }}</span>
                </div>
                <div>
                    <span class="block text-xs font-bold text-gray-400 uppercase">Pendientes</span>
                    <span class="text-lg font-bold text-orange-500">{{ campaignStats.pending }}</span>
                </div>
                <div class="flex-1 text-right">
                    <Button label="Enviar Recordatorio Masivo" icon="pi pi-envelope" size="small" @click="sendReminder" />
                </div>
            </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200">
            <div class="p-4 border-b border-gray-100 font-bold text-gray-700">
                Usuarios Pendientes de Confirmar
            </div>
            <DataTable :value="pendingAudits" class="p-datatable-sm text-sm">
                <Column field="user" header="EMPLEADO"></Column>
                <Column field="department" header="DEPARTAMENTO"></Column>
                <Column field="asset" header="EQUIPO ASIGNADO"></Column>
                <Column field="last_confirm" header="ÚLT. CONFIRMACIÓN"></Column>
                <Column header="ESTADO">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.status" :severity="getStatusSeverity(slotProps.data.status)" />
                    </template>
                </Column>
                <Column header="ACCIÓN">
                    <template #body>
                        <Button icon="pi pi-send" text rounded severity="info" tooltip="Reenviar mail individual" />
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>
</template>