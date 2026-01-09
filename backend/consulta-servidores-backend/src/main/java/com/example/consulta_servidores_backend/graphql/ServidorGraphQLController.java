package com.example.consulta_servidores_backend.graphql;

import java.util.List;

import org.springframework.graphql.data.method.annotation.*;
import org.springframework.stereotype.Controller;

import com.example.consulta_servidores_backend.model.Servidor;
import com.example.consulta_servidores_backend.service.ServidorService;

@Controller
public class ServidorGraphQLController {

    private final ServidorService service;

    public ServidorGraphQLController(ServidorService service) {
        this.service = service;
    }

    @QueryMapping                                               
    public List<Servidor> servidores() {
        return service.listar();
    }

    @MutationMapping
    public Servidor cadastrarServidor(@Argument ServidorInput input) {
        return service.cadastrar(input);
    }

    @MutationMapping
    public Boolean removerServidor(@Argument Long id) {
        return service.remover(id);
    }

    @MutationMapping
    public Servidor atualizarServidor(@Argument Long id, @Argument ServidorInput input) {
        return service.atualizar(id, input);
    }
}
