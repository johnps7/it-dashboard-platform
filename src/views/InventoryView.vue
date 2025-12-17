<script setup>
import { ref } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import InputText from 'primevue/inputtext';
import Dropdown from 'primevue/dropdown';
import Calendar from 'primevue/calendar';
import InputSwitch from 'primevue/inputswitch';
import Button from 'primevue/button';
import Tag from 'primevue/tag';

// Datos simulados (Mock Data)
const equipos = ref([
    { id: 1, nombre: 'MacBook Pro M1', usuario: 'Telma Aja', email: 'telma@empresa.com', fecha_alta: '17/12/2025', ultimo_acceso: '17/12/2025', estado: 'En Uso', visible: true },
    { id: 2, nombre: 'Dell Latitude 5420', usuario: 'Patricia Ooms', email: 'patricia@empresa.com', fecha_alta: '17/12/2025', ultimo_acceso: '15/12/2025', estado: 'En Uso', visible: true },
    { id: 3, nombre: 'iPhone 13', usuario: 'Uma Maya', email: 'uma@empresa.com', fecha_alta: '10/11/2025', ultimo_acceso: '-', estado: 'Stock', visible: false },
    { id: 4, nombre: 'Monitor HP 24"', usuario: 'Marcos Mayordomo', email: 'marcos@empresa.com', fecha_alta: '01/12/2025', ultimo_acceso: '-', estado: 'Averiado', visible: true },
]);

// Opciones para dropdowns
const estados = ref([
    { name: 'En Uso', code: 'EU' },
    { name: 'Stock', code: 'ST' },
    { name: 'Averiado', code: 'AV' }
]);

const mostrarBloqueados = ref(false);
const selectedProducts = ref();

// Estilos condicionales para el estado
const getSeverity = (status) => {
    switch (status) {
        case 'En Uso': return 'success';     // Verde
        case 'Stock': return 'info';         // Azul
        case 'Averiado': return 'danger';    // Rojo
        default: return null;
    }
};
</script>

<template>
    <div>
        <div class="flex justify-between items-center mb-6">
            <div>
                <h1 class="text-xl font-bold text-gray-800">Equipos IT</h1>
            </div>
            <Button label="+ Alta equipos" icon="pi pi-plus" class="bg-delta-primary border-none hover:bg-opacity-90 px-4 py-2" />
        </div>

        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
            <h3 class="font-bold text-gray-800 mb-4 text-base border-b border-gray-100 pb-2">Buscador</h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-gray-600">ID / Etiqueta</label>
                    <InputText class="w-full p-inputtext-sm" placeholder="" />
                </div>
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-gray-600">Usuario Asignado</label>
                    <InputText class="w-full p-inputtext-sm" />
                </div>
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-gray-600">Email</label>
                    <InputText class="w-full p-inputtext-sm" />
                </div>

                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-gray-600">Tipo Equipo</label>
                    <Dropdown :options="estados" optionLabel="name" placeholder="Seleccionar" class="w-full p-inputtext-sm" />
                </div>
                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-gray-600">Ubicación</label>
                    <Dropdown :options="estados" optionLabel="name" placeholder="Seleccionar" class="w-full p-inputtext-sm" />
                </div>
                 <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-gray-600">Estado Administrativo</label>
                    <Dropdown :options="estados" optionLabel="name" placeholder="Seleccionar" class="w-full p-inputtext-sm" />
                </div>

                <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-gray-600">Fecha Compra (Desde)</label>
                    <Calendar class="w-full p-inputtext-sm" showIcon />
                </div>
                 <div class="flex flex-col gap-2">
                    <label class="text-xs font-bold text-gray-600">Fecha Compra (Hasta)</label>
                    <Calendar class="w-full p-inputtext-sm" showIcon />
                </div>
            </div>

            <div class="flex justify-between items-center mt-4">
                <div class="flex items-center gap-2">
                    <InputSwitch v-model="mostrarBloqueados" />
                    <span class="text-sm text-gray-600">Mostrar equipos de baja</span>
                </div>
                <Button label="Buscar" class="bg-delta-primary border-none px-8 py-2 font-bold" />
            </div>
        </div>

        <div class="bg-white p-0 rounded-lg shadow-sm border border-gray-200 overflow-hidden overflow-x-auto">
             <div class="p-4 border-b border-gray-100">
                <h3 class="font-bold text-gray-800 text-base">Resultados de la búsqueda</h3>
            </div>
            
            <DataTable 
                :value="equipos" 
                v-model:selection="selectedProducts" 
                dataKey="id"
                tableStyle="min-width: 50rem"
                class="p-datatable-sm text-sm"
                :pt="{
                    headerRow: { class: 'bg-gray-50 text-gray-500 text-xs uppercase' },
                    bodyRow: { class: 'hover:bg-gray-50' }
                }"
            >
                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
                
                <Column field="nombre" header="NOMBRE EQUIPO" sortable class="font-medium text-gray-700"></Column>
                <Column field="usuario" header="USUARIO" sortable></Column>
                <Column field="email" header="EMAIL" class="text-gray-500"></Column>
                <Column field="fecha_alta" header="FECHA COMPRA" sortable></Column>
                <Column field="ultimo_acceso" header="ÚLTIMO ACCESO (ESET)" sortable></Column>
                
                <Column header="ESTADO">
                    <template #body="slotProps">
                         <Tag :value="slotProps.data.estado" :severity="getSeverity(slotProps.data.estado)" class="uppercase text-xs px-2 py-1" />
                    </template>
                </Column>

                <Column header="VISIBLE" class="text-center">
                    <template #body>
                         <i class="pi pi-eye text-gray-400"></i>
                    </template>
                </Column>

                <Column style="width: 4rem; text-align: center">
                    <template #body>
                        <button class="text-gray-500 hover:text-delta-primary border border-gray-300 rounded p-1 hover:border-delta-primary transition-colors">
                            <i class="pi pi-list"></i>
                        </button>
                    </template>
                </Column>
            </DataTable>

            <div class="p-4 bg-white"></div>
        </div>
    </div>
</template>

<style scoped>
/* Ajustes finos para PrimeVue para que coincida con Delta */
:deep(.p-inputtext) {
    border-radius: 0.375rem; /* rounded-md */
    border-color: #d1d5db;
}
:deep(.p-inputtext):focus {
    border-color: #00758F;
    box-shadow: 0 0 0 1px #00758F;
}
:deep(.p-column-header-content) {
    font-weight: 700;
    color: #6b7280; /* Gray 500 */
}
</style>