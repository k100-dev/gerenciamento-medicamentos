<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container">
      <a class="navbar-brand" href="/">Estoque de Medicamentos</a>
      <div class="navbar-nav">
        <router-link class="nav-link" to="/">Listagem</router-link>
        <router-link class="nav-link" to="/formulario">Novo Medicamento</router-link>
        <router-link class="nav-link" to="/sobre">Sobre</router-link>
      </div>
    </div>
  </nav>
  <div class="container mt-4">
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>