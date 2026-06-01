package com.bar.barbackend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bar.barbackend.model.DetalleVenta;
import com.bar.barbackend.model.Producto;
import com.bar.barbackend.repository.DetalleVentaRepository;
import com.bar.barbackend.repository.ProductoRepository;

@Service
public class DetalleVentaService {

    @Autowired
    private DetalleVentaRepository detalleVentaRepository;

    @Autowired
    private ProductoRepository productoRepository;

    public List<DetalleVenta> listarDetalles() {
        return detalleVentaRepository.findAll();
    }

    public DetalleVenta obtenerDetallePorId(Long id) {
        return detalleVentaRepository.findById(id).orElse(null);
    }

    public DetalleVenta crearDetalle(DetalleVenta detalle) {

        if (detalle.getProducto() == null || detalle.getProducto().getId() == null) return null;
        if (detalle.getVenta() == null || detalle.getVenta().getId() == null) return null;
        if (detalle.getCantidad() == null || detalle.getCantidad() <= 0) return null;
        if (detalle.getPrecioUnitario() == null || detalle.getPrecioUnitario() < 0) return null;

        Producto producto = productoRepository.findById(detalle.getProducto().getId()).orElse(null);

        if (producto == null) return null;
        if (producto.getStock() == null || producto.getStock() < detalle.getCantidad()) return null;

        detalle.setSubtotal(detalle.getCantidad() * detalle.getPrecioUnitario());

        producto.setStock(producto.getStock() - detalle.getCantidad());
        productoRepository.save(producto);

        return detalleVentaRepository.save(detalle);
    }

    public boolean eliminarDetalle(Long id) {

        DetalleVenta detalle = detalleVentaRepository.findById(id).orElse(null);

        if (detalle == null) return false;

        detalleVentaRepository.delete(detalle);
        return true;
    }
}