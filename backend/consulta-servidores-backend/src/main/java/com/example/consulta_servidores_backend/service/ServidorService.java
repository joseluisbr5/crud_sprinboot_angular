package com.example.consulta_servidores_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.consulta_servidores_backend.model.Servidor;
import com.example.consulta_servidores_backend.repository.ServidorRepository;
import com.example.consulta_servidores_backend.graphql.ServidorInput;

@Service
public class ServidorService {

    private final ServidorRepository repository;

    public ServidorService(ServidorRepository repository) {
        this.repository = repository;
    }

    public List<Servidor> listar() {
        return repository.findAll();
    }

    public Servidor cadastrar(ServidorInput input) {
        Servidor s = new Servidor();
        s.setNome(input.getNome());
        s.setCargo(input.getCargo());
        return repository.save(s);
    }

    public boolean remover(Long id) {
        repository.deleteById(id);
        return true;
    }

    public Servidor atualizar(Long id, ServidorInput input) {
        Servidor s = repository.findById(id).orElseThrow();
        s.setNome(input.getNome());
        s.setCargo(input.getCargo());
        return repository.save(s);
    }
}
