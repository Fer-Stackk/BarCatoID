package com.bar.barbackend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bar.barbackend.model.InventarioMovimiento;
import com.bar.barbackend.model.Producto;
import com.bar.barbackend.repository.InventarioMovimientoRepository;
import com.bar.barbackend.repository.ProductoRepository;

@Service
public class InventarioService {

    @Autowired
    private InventarioMovimientoRepository movimientoRepository;

    @Autowired
    private ProductoRepository productoRepository;

    public List<InventarioMovimiento> listarMovimientos() {
        return movimientoRepository.findAll();
    }

    public InventarioMovimiento registrarEntrada(InventarioMovimiento movimiento) {

        Producto producto = productoRepository.findById(
                movimiento.getProducto().getId()
        ).orElse(null);

        if (producto == null || movimiento.getCantidad() == null || movimiento.getCantidad() <= 0) {
            return null;
        }

        producto.setStock(producto.getStock() + movimiento.getCantidad());
        productoRepository.save(producto);

        movimiento.setTipoMovimiento("ENTRADA");

        return movimientoRepository.save(movimiento);
    }

    public InventarioMovimiento registrarSalida(InventarioMovimiento movimiento) {

        Producto producto = productoRepository.findById(
                movimiento.getProducto().getId()
        ).orElse(null);

        if (producto == null || movimiento.getCantidad() == null || movimiento.getCantidad() <= 0) {
            return null;
        }

        if (producto.getStock() < movimiento.getCantidad()) {
            return null;
        }

        producto.setStock(producto.getStock() - movimiento.getCantidad());
        productoRepository.save(producto);

        movimiento.setTipoMovimiento("SALIDA");

        return movimientoRepository.save(movimiento);
    }
}