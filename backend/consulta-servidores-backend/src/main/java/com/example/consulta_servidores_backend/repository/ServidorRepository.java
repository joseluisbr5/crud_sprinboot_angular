package com.example.consulta_servidores_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.consulta_servidores_backend.model.Servidor;

public interface ServidorRepository extends JpaRepository<Servidor, Long> {
}
