package com.example.consulta_servidores_backend.dto;

public class ServidorDTO {

    private Long id;
    private String nome;
    private String cargo;

    public ServidorDTO(Long id, String nome, String cargo) {
        this.id = id;
        this.nome = nome;
        this.cargo = cargo;
    }

    public Long getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public String getCargo() {
        return cargo;
    }
}
