package com.bar.barbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bar.barbackend.model.InventarioMovimiento;

public interface InventarioMovimientoRepository extends JpaRepository<InventarioMovimiento, Long> {

}