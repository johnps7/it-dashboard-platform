import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import InventoryView from '../views/InventoryView.vue'
import DashboardHomeView from '../views/DashboardHomeView.vue' 
import WarehouseView from '../views/WarehouseView.vue'        
import TicketsView from '../views/TicketsView.vue'             
import WipView from '../views/WipView.vue' 
import AuditView from '../views/AuditView.vue' 
import EsetView from '../views/EsetView.vue'   
import AppLayout from '../components/AppLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: LoginView },
    { 
      path: '/dashboard', 
      component: AppLayout,
      children: [
        { path: '', redirect: '/dashboard/home' },
        
        // Vistas
        { path: 'home', name: 'Dashboard', component: DashboardHomeView },
        { path: 'inventory', name: 'Inventario', component: InventoryView },
        { path: 'warehouse', name: 'Almacén', component: WarehouseView },
        { path: 'tickets', name: 'Tickets', component: TicketsView },
        { path: 'audit', name: 'Auditoría Trimestral', component: AuditView }, 
        { path: 'reports', name: 'Informes ESET', component: EsetView },      
      ]
    }
  ]
})

export default router