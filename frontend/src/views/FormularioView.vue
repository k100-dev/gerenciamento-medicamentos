<template>
  <div class="container mt-4">
    <div class="row justify-content-center">
      <div class="col-lg-8 col-xl-7">
        
        <!-- Cabeçalho simples -->
        <div class="text-center mb-4">
          <h3 class="text-primary mb-1">
            {{ id ? 'Editar Medicamento' : 'Novo Medicamento' }}
          </h3>
          <p class="text-muted mb-0">
            {{ id ? 'Atualize as informações abaixo' : 'Preencha os dados do medicamento' }}
          </p>
        </div>

        <!-- Mensagem de feedback -->
        <div v-if="mensagem" 
             :class="['alert', sucesso ? 'alert-success' : 'alert-danger']" 
             role="alert">
          {{ mensagem }}
          <button type="button" class="btn-close float-end" @click="mensagem = ''"></button>
        </div>

        <div class="bg-light border rounded-3 p-4">
          <form @submit.prevent="salvar" class="row g-3">
            
            <div class="col-md-8">
              <label class="form-label fw-semibold">Nome Comercial</label>
              <input 
                v-model="medicamento.nome" 
                type="text" 
                class="form-control" 
                placeholder="Ex: Paracetamol 750mg"
                required>
            </div>

            <div class="col-md-4">
              <label class="form-label fw-semibold">Categoria</label>
              <input 
                v-model="medicamento.categoria" 
                type="text" 
                class="form-control" 
                placeholder="Ex: Analgésico"
                required>
            </div>

            <div class="col-12">
              <label class="form-label fw-semibold">Princípio Ativo</label>
              <input 
                v-model="medicamento.principioAtivo" 
                type="text" 
                class="form-control" 
                placeholder="Ex: Paracetamol"
                required>
            </div>

            <div class="col-md-6">
              <label class="form-label fw-semibold">Fornecedor</label>
              <input 
                v-model="medicamento.fornecedor" 
                type="text" 
                class="form-control" 
                placeholder="Ex: EMS, Medley..."
                required>
            </div>

            <div class="col-md-6">
              <label class="form-label fw-semibold">Data de Validade</label>
              <input 
                v-model="medicamento.dataValidade" 
                type="date" 
                class="form-control" 
                required>
            </div>

            <div class="col-md-6">
              <label class="form-label fw-semibold">Quantidade em Estoque</label>
              <input 
                v-model="medicamento.quantidadeEstoque" 
                type="number" 
                min="0"
                class="form-control" 
                required>
            </div>

            <div class="col-md-6">
              <label class="form-label fw-semibold">Quantidade Mínima</label>
              <input 
                v-model="medicamento.quantidadeMinima" 
                type="number" 
                min="0"
                class="form-control" 
                required>
            </div>

            <div class="col-12 mt-4 d-flex gap-3">
              <button 
                type="submit" 
                class="btn btn-primary flex-fill">
                Salvar Medicamento
              </button>
              
              <button 
                type="button" 
                class="btn btn-secondary flex-fill"
                @click="$router.push('/')">
                Cancelar
              </button>
            </div>
          </form>
        </div>

        <div class="text-center mt-4">
          <small class="text-muted">* Todos os campos são obrigatórios</small>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import medicamentoService from '../services/medicamentoService'

export default {
  name: 'FormularioView',
  props: {
    id: { type: String, default: null }
  },
  data() {
    return {
      medicamento: {
        nome: '',
        principioAtivo: '',
        categoria: '',
        quantidadeEstoque: 0,
        quantidadeMinima: 0,
        dataValidade: '',
        fornecedor: ''
      },
      mensagem: '',
      sucesso: true
    }
  },
  async created() {
    if (this.id) {
      try {
        const response = await medicamentoService.getById(this.id)
        this.medicamento = { ...response.data }
        if (this.medicamento.dataValidade) {
          this.medicamento.dataValidade = this.medicamento.dataValidade.split('T')[0]
        }
      } catch (error) {
        this.mensagem = 'Erro ao carregar os dados do medicamento.'
        this.sucesso = false
      }
    }
  },
  methods: {
    async salvar() {
      try {
        if (this.id) {
          await medicamentoService.update(this.id, this.medicamento)
          this.mensagem = 'Medicamento atualizado com sucesso!'
        } else {
          await medicamentoService.create(this.medicamento)
          this.mensagem = 'Medicamento cadastrado com sucesso!'
        }
        
        this.sucesso = true

        setTimeout(() => {
          this.$router.push('/')
        }, 1600)

      } catch (error) {
        this.mensagem = 'Erro ao salvar. Verifique os dados e tente novamente.'
        this.sucesso = false
      }
    }
  }
}
</script>