import { createRouter, createWebHistory } from 'vue-router'

import PocetnaView from '../views/PocetnaView.vue'
import ZivotinjeView from '../views/ZivotinjeView.vue'
import PrijavaView from '../views/PrijavaView.vue'
import RegistracijaView from '../views/RegistracijaView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'pocetna', component: PocetnaView },
    { path: '/zivotinje', name: 'zivotinje', component: ZivotinjeView },
    { path: '/prijava', name: 'prijava', component: PrijavaView },
    { path: '/registracija', name: 'registracija', component: RegistracijaView },
  ],
})

export default router
