package com.bar.barbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bar.barbackend.model.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

}