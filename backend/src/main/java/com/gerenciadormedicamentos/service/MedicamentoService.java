package com.gerenciadormedicamentos.service;

import com.gerenciadormedicamentos.model.Medicamento;
import com.gerenciadormedicamentos.repository.MedicamentoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MedicamentoService {

    @Autowired
    private MedicamentoRepository repository;

    public List<Medicamento> findAll() {
        return repository.findAll();
    }

    public Optional<Medicamento> findById(Long id) {
        return repository.findById(id);
    }

    public Medicamento save(Medicamento medicamento) {
        if (medicamento.getQuantidadeEstoque() < 0) {
            throw new IllegalArgumentException("Quantidade em estoque não pode ser negativa");
        }
        if (medicamento.getQuantidadeMinima() < 0) {
            throw new IllegalArgumentException("Quantidade mínima não pode ser negativa");
        }
        return repository.save(medicamento);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}