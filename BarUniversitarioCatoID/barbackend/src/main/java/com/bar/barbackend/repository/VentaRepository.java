package com.bar.barbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bar.barbackend.model.Venta;

public interface VentaRepository extends JpaRepository<Venta, Long> {

}