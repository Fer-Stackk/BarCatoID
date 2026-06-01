package com.bar.barbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bar.barbackend.model.TransaccionPago;

public interface TransaccionPagoRepository extends JpaRepository<TransaccionPago, Long> {

}