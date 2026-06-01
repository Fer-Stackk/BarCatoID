package com.bar.barbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bar.barbackend.model.Categoria;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {

}