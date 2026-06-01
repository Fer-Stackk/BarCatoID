package com.bar.barbackend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bar.barbackend.model.Producto;
import com.bar.barbackend.repository.ProductoRepository;

@Service
public class ProductoService {

    @Autowired
    private ProductoRepository productoRepository;

    public List<Producto> listarProductos() {
        return productoRepository.findAll();
    }

    public Producto obtenerProductoPorId(Long id) {
        return productoRepository.findById(id).orElse(null);
    }

    public Producto crearProducto(Producto producto) {

        if (producto.getNombre() == null || producto.getNombre().isBlank()) return null;
        if (producto.getPrecio() == null || producto.getPrecio() < 0) return null;
        if (producto.getStock() == null || producto.getStock() < 0) return null;
        if (producto.getCategoria() == null || producto.getCategoria().getId() == null) return null;

        producto.setEstado(true);
        return productoRepository.save(producto);
    }

    public Producto actualizarProducto(Long id, Producto productoActualizado) {

        Producto producto = productoRepository.findById(id).orElse(null);

        if (producto == null) return null;
        if (productoActualizado.getNombre() == null || productoActualizado.getNombre().isBlank()) return null;
        if (productoActualizado.getPrecio() == null || productoActualizado.getPrecio() < 0) return null;
        if (productoActualizado.getStock() == null || productoActualizado.getStock() < 0) return null;

        producto.setNombre(productoActualizado.getNombre());
        producto.setDescripcion(productoActualizado.getDescripcion());
        producto.setPrecio(productoActualizado.getPrecio());
        producto.setStock(productoActualizado.getStock());
        producto.setCategoria(productoActualizado.getCategoria());

        return productoRepository.save(producto);
    }

    public boolean eliminarProducto(Long id) {

        Producto producto = productoRepository.findById(id).orElse(null);

        if (producto == null) return false;

        productoRepository.delete(producto);
        return true;
    }

    public List<Producto> listarProductosConStockBajo() {
        return productoRepository.findAll()
                .stream()
                .filter(producto -> producto.getStock() != null && producto.getStock() <= 5)
                .toList();
    }
}