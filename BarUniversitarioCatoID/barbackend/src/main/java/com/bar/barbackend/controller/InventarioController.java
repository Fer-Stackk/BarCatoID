package com.bar.barbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bar.barbackend.dto.ApiResponse;
import com.bar.barbackend.model.InventarioMovimiento;
import com.bar.barbackend.service.InventarioService;

@RestController
@RequestMapping("/api/inventario")
public class InventarioController {

    @Autowired
    private InventarioService inventarioService;

    @GetMapping("/movimientos")
    public ApiResponse<List<InventarioMovimiento>> listarMovimientos() {
        return new ApiResponse<>(
                true,
                "Lista de movimientos de inventario",
                inventarioService.listarMovimientos());
    }

    @PostMapping("/entrada")
    public ApiResponse<InventarioMovimiento> registrarEntrada(
            @RequestBody InventarioMovimiento movimiento) {

        InventarioMovimiento entrada = inventarioService.registrarEntrada(movimiento);

        if (entrada == null) {
            return new ApiResponse<>(
                    false,
                    "No se pudo registrar la entrada de stock",
                    null);
        }

        return new ApiResponse<>(
                true,
                "Entrada de stock registrada correctamente",
                entrada);
    }

    @PostMapping("/salida")
    public ApiResponse<InventarioMovimiento> registrarSalida(
            @RequestBody InventarioMovimiento movimiento) {

        InventarioMovimiento salida = inventarioService.registrarSalida(movimiento);

        if (salida == null) {
            return new ApiResponse<>(
                    false,
                    "No se pudo registrar la salida. Revise el producto o el stock disponible",
                    null);
        }

        return new ApiResponse<>(
                true,
                "Salida de stock registrada correctamente",
                salida);
    }
}