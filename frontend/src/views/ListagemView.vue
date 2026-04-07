<template>
  <div>
    <h2 class="mb-4">Listagem de Medicamentos</h2>

    <div class="mb-3">
      <input 
        v-model="termoBusca" 
        type="text" 
        class="form-control" 
        placeholder="Buscar por nome ou princípio ativo..."
      >
    </div>

    <table class="table table-hover align-middle">
      <thead class="table-dark">
        <tr>
          <th>Nome</th>
          <th>Princípio Ativo</th>
          <th>Categoria</th>
          <th>Estoque Atual</th>
          <th>Mínima</th>
          <th>Data de Validade</th>
          <th>Fornecedor</th>
          <th>Status</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="med in medicamentosFiltrados" :key="med.id"
            :class="{ 'table-danger': isVencido(med), 'table-warning': isEstoqueBaixo(med) && !isVencido(med) }">
          
          <td>{{ med.nome }}</td>
          <td>{{ med.principioAtivo }}</td>
          <td>{{ med.categoria }}</td>
          <td>{{ med.quantidadeEstoque }}</td>
          <td>{{ med.quantidadeMinima }}</td>
          <td>{{ formatarData(med.dataValidade) }}</td>
          <td>{{ med.fornecedor }}</td>
          <td>
            <span v-if="isVencido(med)" class="badge bg-danger">VENCIDO</span>
            <span v-else-if="isEstoqueBaixo(med)" class="badge bg-warning text-dark">Estoque Baixo</span>
            <span v-else class="badge bg-success">Normal</span>
          </td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editar(med.id)">Editar</button>
            <button class="btn btn-sm btn-danger" @click="confirmarExclusao(med.id, med.nome)">Excluir</button>
          </td>
        </tr>
      </tbody>
    </table>

    <button class="btn btn-success" @click="novoMedicamento">Novo Medicamento</button>
  </div>
</template>

<script>
import medicamentoService from '../services/medicamentoService'

export default {
  name: 'ListagemView',
  data() {
    return {
      medicamentos: [],
      termoBusca: ''
    }
  },
  computed: {
    medicamentosFiltrados() {
      if (!this.termoBusca) return this.medicamentos
      const termo = this.termoBusca.toLowerCase()
      return this.medicamentos.filter(med => 
        med.nome.toLowerCase().includes(termo) || 
        med.principioAtivo.toLowerCase().includes(termo)
      )
    }
  },
  async created() {
    await this.carregarMedicamentos()
  },
  methods: {
    async carregarMedicamentos() {
      const response = await medicamentoService.getAll()
      this.medicamentos = response.data
    },

    formatarData(data) {
      if (!data) return '-'
      const [ano, mes, dia] = data.split('-')
      return `${dia}/${mes}/${ano}`
    },

    isEstoqueBaixo(med) {
      return med.quantidadeEstoque <= med.quantidadeMinima
    },

    isVencido(med) {
      if (!med.dataValidade) return false
      return new Date(med.dataValidade) <= new Date()
    },

    async confirmarExclusao(id, nome) {
      if (confirm(`Deseja realmente excluir o medicamento "${nome}"?`)) {
        await medicamentoService.delete(id)
        alert('Medicamento excluído com sucesso!')
        await this.carregarMedicamentos()
      }
    },

    editar(id) {
      this.$router.push({ path: '/formulario', query: { id } })
    },

    novoMedicamento() {
      this.$router.push('/formulario')
    }
  }
}
</script>