<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-10 col-xl-8">
        <div class="card shadow-sm">
          <div class="card-header bg-primary text-white text-center py-4">
            <h2 class="mb-0">Sobre o Sistema</h2>
          </div>
          
          <div class="card-body p-5">
            <h4 class="mb-4 text-primary">Gerenciador de Medicamentos</h4>
            
            <p class="lead">
              Sistema web para controle de estoque de medicamentos desenvolvido como projeto acadêmico 
              para a disciplina de Desenvolvimento Web - Frontend.
            </p>

            <hr>

            <h5 class="mt-5 mb-3">Objetivo do Sistema</h5>
            <p>
              O Gerenciador de Medicamentos tem como propósito auxiliar farmácias e Unidades Básicas de Saúde 
              no gerenciamento eficiente do estoque de medicamentos, permitindo o cadastro, consulta, 
              atualização e exclusão de itens, com alertas visuais para medicamentos com estoque baixo 
              ou próximos ao vencimento.
            </p>

            <h5 class="mt-5 mb-3">Tecnologias Utilizadas</h5>
            <div class="row">
              <div class="col-md-6">
                <ul class="list-group list-group-flush">
                  <li class="list-group-item"><strong>Frontend:</strong> Vue.js 3 (Options API) + Vue Router</li>
                  <li class="list-group-item"><strong>Estilização:</strong> Bootstrap 5</li>
                  <li class="list-group-item"><strong>Requisições HTTP:</strong> Axios</li>
                </ul>
              </div>
              <div class="col-md-6">
                <ul class="list-group list-group-flush">
                  <li class="list-group-item"><strong>Backend:</strong> Java + Spring Boot</li>
                  <li class="list-group-item"><strong>Persistência:</strong> JPA + Hibernate</li>
                  <li class="list-group-item"><strong>Banco de Dados:</strong> H2 (modo arquivo)</li>
                </ul>
              </div>
            </div>

            <hr class="my-5">

            <h5 class="mb-4">Equipe de Desenvolvimento</h5>
            <div class="row g-4">
              <div class="col-md-6">
                <div class="card h-100 border-0 shadow-sm">
                  <div class="card-body">
                    <h6 class="text-primary">Tarik Kassem</h6>
                    <p class="text-muted mb-1">Engenheiro de Software - Backend</p>
                    <p class="small text-secondary">
                      Responsável pelo desenvolvimento da API REST, modelagem de dados, 
                      regras de negócio e integração com o banco de dados.
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card h-100 border-0 shadow-sm">
                  <div class="card-body">
                    <h6 class="text-primary">Vitor Cruz</h6>
                    <p class="text-muted mb-1">Engenheiro de Software - Frontend</p>
                    <p class="small text-secondary">
                      Responsável pelo desenvolvimento da interface SPA, navegação, 
                      componentes visuais e experiência do usuário.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-5 text-center text-muted">
              <p class="mb-1">
                <strong>Instituto Filadélfia Londrina (UNIFIL)</strong>
              </p>
              <p class="small">
                Londrina - PR | 2026
              </p>
            </div>
          </div>

          <div class="card-footer text-center py-3 bg-light">
            <small class="text-muted">
              Projeto desenvolvido para fins acadêmicos - Todos os direitos reservados aos autores.
            </small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SobreView'
}
</script>