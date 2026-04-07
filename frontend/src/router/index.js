import { createRouter, createWebHistory } from 'vue-router'
import ListagemView from '../views/ListagemView.vue'
import FormularioView from '../views/FormularioView.vue'
import SobreView from '../views/SobreView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'listagem',
      component: ListagemView
    },
    {
      path: '/formulario',
      name: 'formulario',
      component: FormularioView,
      props: true
    },
    {
      path: '/sobre',
      name: 'sobre',
      component: SobreView
    }
  ]
})

export default router