package com.bar.barbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bar.barbackend.dto.ApiResponse;
import com.bar.barbackend.model.DetalleVenta;
import com.bar.barbackend.service.DetalleVentaService;

@RestController
@RequestMapping("/api/detalles")
public class DetalleVentaController {

    @Autowired
    private DetalleVentaService detalleVentaService;

    @GetMapping
    public ApiResponse<List<DetalleVenta>> listarDetalles() {
        return new ApiResponse<>(
                true,
                "Lista de detalles de venta",
                detalleVentaService.listarDetalles());
    }

    @GetMapping("/{id}")
    public ApiResponse<DetalleVenta> obtenerDetallePorId(@PathVariable Long id) {

        DetalleVenta detalle = detalleVentaService.obtenerDetallePorId(id);

        if (detalle == null) {
            return new ApiResponse<>(false, "Detalle no encontrado", null);
        }

        return new ApiResponse<>(true, "Detalle encontrado", detalle);
    }

    @PostMapping
    public ApiResponse<DetalleVenta> crearDetalle(@RequestBody DetalleVenta detalle) {

        DetalleVenta detalleCreado = detalleVentaService.crearDetalle(detalle);

        if (detalleCreado == null) {
            return new ApiResponse<>(
                    false,
                    "No se pudo registrar el detalle. Revise stock, producto, venta o datos obligatorios",
                    null);
        }

        return new ApiResponse<>(
                true,
                "Detalle de venta creado correctamente",
                detalleCreado);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> eliminarDetalle(@PathVariable Long id) {

        boolean eliminado = detalleVentaService.eliminarDetalle(id);

        if (!eliminado) {
            return new ApiResponse<>(false, "Detalle no encontrado", null);
        }

        return new ApiResponse<>(true, "Detalle eliminado correctamente", null);
    }
}