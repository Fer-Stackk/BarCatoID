package com.bar.barbackend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bar.barbackend.dto.ApiResponse;
import com.bar.barbackend.model.Producto;
import com.bar.barbackend.service.ReporteService;

@RestController
@RequestMapping("/api/reportes")
public class ReporteController {

    @Autowired
    private ReporteService reporteService;

    @GetMapping("/total-productos")
    public ApiResponse<Long> totalProductos() {
        return new ApiResponse<>(true, "Total de productos registrados", reporteService.totalProductos());
    }

    @GetMapping("/total-categorias")
    public ApiResponse<Long> totalCategorias() {
        return new ApiResponse<>(true, "Total de categorías registradas", reporteService.totalCategorias());
    }

    @GetMapping("/total-ventas-registradas")
    public ApiResponse<Long> totalVentasRegistradas() {
        return new ApiResponse<>(true, "Total de ventas registradas", reporteService.totalVentasRegistradas());
    }

    @GetMapping("/total-dinero-ventas")
    public ApiResponse<Double> totalDineroVentas() {
        return new ApiResponse<>(true, "Total de dinero vendido", reporteService.totalDineroVentas());
    }

    @GetMapping("/stock-bajo")
    public ApiResponse<List<Producto>> productosStockBajo() {
        return new ApiResponse<>(true, "Productos con stock bajo", reporteService.productosStockBajo());
    }

    @GetMapping("/dashboard")
    public ApiResponse<Map<String, Object>> datosDashboard() {
        return new ApiResponse<>(true, "Datos para dashboard y gráficos", reporteService.datosDashboard());
    }

    @GetMapping("/ventas-metodo-pago")
    public ApiResponse<Map<String, Long>> ventasPorMetodoPago() {
        return new ApiResponse<>(true, "Datos para gráfico de ventas por método de pago", reporteService.ventasPorMetodoPago());
    }
}