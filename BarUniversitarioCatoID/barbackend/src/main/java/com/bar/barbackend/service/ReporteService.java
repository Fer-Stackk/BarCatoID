package com.bar.barbackend.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bar.barbackend.model.Producto;
import com.bar.barbackend.model.Venta;
import com.bar.barbackend.repository.CategoriaRepository;
import com.bar.barbackend.repository.ProductoRepository;
import com.bar.barbackend.repository.VentaRepository;

@Service
public class ReporteService {

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private CategoriaRepository categoriaRepository;

    @Autowired
    private VentaRepository ventaRepository;

    public long totalProductos() {
        return productoRepository.count();
    }

    public long totalCategorias() {
        return categoriaRepository.count();
    }

    public long totalVentasRegistradas() {
        return ventaRepository.count();
    }

    public Double totalDineroVentas() {
        return ventaRepository.findAll()
                .stream()
                .filter(venta -> venta.getTotal() != null)
                .mapToDouble(Venta::getTotal)
                .sum();
    }

    public List<Producto> productosStockBajo() {
        return productoRepository.findAll()
                .stream()
                .filter(producto -> producto.getStock() != null && producto.getStock() <= 5)
                .toList();
    }

    public Map<String, Object> datosDashboard() {

        Map<String, Object> datos = new HashMap<>();

        datos.put("totalProductos", totalProductos());
        datos.put("totalCategorias", totalCategorias());
        datos.put("totalVentasRegistradas", totalVentasRegistradas());
        datos.put("totalDineroVentas", totalDineroVentas());
        datos.put("productosStockBajo", productosStockBajo().size());

        return datos;
    }

    public Map<String, Long> ventasPorMetodoPago() {

        return ventaRepository.findAll()
                .stream()
                .filter(venta -> venta.getMetodoPago() != null)
                .collect(Collectors.groupingBy(
                        Venta::getMetodoPago,
                        Collectors.counting()));
    }
}