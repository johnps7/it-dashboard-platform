<script setup>
import { ref } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Tag from 'primevue/tag';
import Button from 'primevue/button';

const tickets = ref([
    { id: 101, asunto: 'Pantalla parpadea', usuario: 'Telma Aja', activo: 'PC-001', prioridad: 'Alta', estado: 'Abierto' },
    { id: 102, asunto: 'Solicitud licencia Adobe', usuario: 'Marcos M.', activo: '-', prioridad: 'Media', estado: 'En Progreso' },
]);

const getPrioritySeverity = (p) => p === 'Alta' ? 'danger' : 'warning';
</script>

<template>
    <div>
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-xl font-bold text-gray-800">Mesa de Ayuda (Tickets)</h1>
            <Button label="Nuevo Ticket" icon="pi pi-plus" class="bg-delta-primary border-none" />
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200">
            <DataTable :value="tickets" class="p-datatable-sm text-sm">
                <Column field="id" header="# ID" sortable></Column>
                <Column field="asunto" header="ASUNTO"></Column>
                <Column field="usuario" header="SOLICITANTE"></Column>
                <Column field="activo" header="ACTIVO RELACIONADO"></Column>
                <Column header="PRIORIDAD">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.prioridad" :severity="getPrioritySeverity(slotProps.data.prioridad)" />
                    </template>
                </Column>
                <Column field="estado" header="ESTADO"></Column>
                <Column header="ACCIONES">
                    <template #body>
                        <Button icon="pi pi-eye" text rounded severity="secondary" />
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>
</template>