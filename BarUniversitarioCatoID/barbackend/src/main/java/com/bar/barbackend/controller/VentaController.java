package com.bar.barbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bar.barbackend.dto.ApiResponse;
import com.bar.barbackend.model.Venta;
import com.bar.barbackend.service.VentaService;

@RestController
@RequestMapping("/api/ventas")
public class VentaController {

    @Autowired
    private VentaService ventaService;

    @GetMapping
    public ApiResponse<List<Venta>> listarVentas() {
        return new ApiResponse<>(
                true,
                "Lista de ventas",
                ventaService.listarVentas());
    }

    @GetMapping("/{id}")
    public ApiResponse<Venta> obtenerVentaPorId(@PathVariable Long id) {

        Venta venta = ventaService.obtenerVentaPorId(id);

        if (venta == null) {
            return new ApiResponse<>(false, "Venta no encontrada", null);
        }

        return new ApiResponse<>(true, "Venta encontrada", venta);
    }

    @PostMapping
    public ApiResponse<Venta> crearVenta(@RequestBody Venta venta) {
        return new ApiResponse<>(
                true,
                "Venta creada correctamente",
                ventaService.crearVenta(venta));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> eliminarVenta(@PathVariable Long id) {

        boolean eliminada = ventaService.eliminarVenta(id);

        if (!eliminada) {
            return new ApiResponse<>(false, "Venta no encontrada", null);
        }

        return new ApiResponse<>(true, "Venta eliminada correctamente", null);
    }
}