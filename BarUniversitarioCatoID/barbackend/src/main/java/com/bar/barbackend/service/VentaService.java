package com.bar.barbackend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bar.barbackend.model.Venta;
import com.bar.barbackend.repository.VentaRepository;

@Service
public class VentaService {

    @Autowired
    private VentaRepository ventaRepository;

    public List<Venta> listarVentas() {
        return ventaRepository.findAll();
    }

    public Venta obtenerVentaPorId(Long id) {
        return ventaRepository.findById(id).orElse(null);
    }

    public Venta crearVenta(Venta venta) {
        return ventaRepository.save(venta);
    }

    public boolean eliminarVenta(Long id) {

        Venta venta = ventaRepository.findById(id).orElse(null);

        if (venta == null) {
            return false;
        }

        ventaRepository.delete(venta);
        return true;
    }
}