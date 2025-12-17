<script setup>
import { ref } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Tag from 'primevue/tag';
import Button from 'primevue/button';
import TabView from 'primevue/tabview';
import TabPanel from 'primevue/tabpanel';

// Mock Data: Equipos seriados en almacén
const stockEquipos = ref([
    { tag: 'PC-099', modelo: 'Dell Latitude 5420', estado: 'Stock', ubicacion: 'Estantería B' },
    { tag: 'MON-023', modelo: 'Monitor HP 24"', estado: 'Stock', ubicacion: 'Estantería B' },
]);

// Mock Data: Consumibles (Tabla Repuestos)
const consumibles = ref([
    { nombre: 'Ratón USB Básico', cantidad: 12, min: 5, estado: 'OK' },
    { nombre: 'Cable HDMI 1.5m', cantidad: 2, min: 5, estado: 'BAJO' },
    { nombre: 'Adaptador USB-C a RJ45', cantidad: 8, min: 3, estado: 'OK' },
]);

const getStockSeverity = (qty, min) => qty <= min ? 'danger' : 'success';
</script>

<template>
    <div>
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-xl font-bold text-gray-800">Gestión de Almacén</h1>
        </div>

        <div class="card bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <TabView>
                <TabPanel header="Equipos en Stock">
                    <DataTable :value="stockEquipos" class="p-datatable-sm text-sm">
                        <Column field="tag" header="ETIQUETA"></Column>
                        <Column field="modelo" header="MODELO"></Column>
                        <Column field="ubicacion" header="UBICACIÓN FÍSICA"></Column>
                        <Column header="ACCIÓN">
                            <template #body>
                                <Button label="Asignar" text size="small" icon="pi pi-user-plus" />
                            </template>
                        </Column>
                    </DataTable>
                </TabPanel>

                <TabPanel header="Consumibles y Repuestos">
                    <div class="mb-4 flex justify-end">
                        <Button label="+ Añadir Material" size="small" outlined />
                    </div>
                    <DataTable :value="consumibles" class="p-datatable-sm text-sm">
                        <Column field="nombre" header="ARTÍCULO"></Column>
                        <Column field="cantidad" header="CANTIDAD"></Column>
                        <Column field="min" header="MÍNIMO"></Column>
                        <Column header="ESTADO">
                            <template #body="slotProps">
                                <Tag :value="slotProps.data.cantidad <= slotProps.data.min ? 'STOCK BAJO' : 'OK'" 
                                     :severity="getStockSeverity(slotProps.data.cantidad, slotProps.data.min)" />
                            </template>
                        </Column>
                        <Column header="AJUSTAR">
                            <template #body>
                                <div class="flex gap-2">
                                    <Button icon="pi pi-minus" size="small" text rounded severity="secondary" />
                                    <Button icon="pi pi-plus" size="small" text rounded severity="secondary" />
                                </div>
                            </template>
                        </Column>
                    </DataTable>
                </TabPanel>
            </TabView>
        </div>
    </div>
</template>