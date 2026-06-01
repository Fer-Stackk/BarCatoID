package com.bar.barbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.bar.barbackend.model.DetalleVenta;

public interface DetalleVentaRepository extends JpaRepository<DetalleVenta, Long> {

}