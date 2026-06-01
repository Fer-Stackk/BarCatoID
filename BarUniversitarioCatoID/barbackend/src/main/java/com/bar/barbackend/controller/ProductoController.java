package com.bar.barbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bar.barbackend.dto.ApiResponse;
import com.bar.barbackend.model.Producto;
import com.bar.barbackend.service.ProductoService;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    @Autowired
    private ProductoService productoService;

    @GetMapping
    public ApiResponse<List<Producto>> listarProductos() {
        return new ApiResponse<>(
                true,
                "Lista de productos",
                productoService.listarProductos());
    }

    @GetMapping("/stock-bajo")
    public ApiResponse<List<Producto>> listarProductosConStockBajo() {
        return new ApiResponse<>(
                true,
                "Productos con stock bajo",
                productoService.listarProductosConStockBajo());
    }

    @PostMapping
    public ApiResponse<Producto> crearProducto(@RequestBody Producto producto) {
        return new ApiResponse<>(
                true,
                "Producto creado correctamente",
                productoService.crearProducto(producto));
    }

    @PutMapping("/{id}")
    public ApiResponse<Producto> actualizarProducto(
            @PathVariable Long id,
            @RequestBody Producto producto) {

        Producto productoActualizado =
                productoService.actualizarProducto(id, producto);

        if (productoActualizado == null) {
            return new ApiResponse<>(
                    false,
                    "Producto no encontrado",
                    null);
        }

        return new ApiResponse<>(
                true,
                "Producto actualizado correctamente",
                productoActualizado);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> eliminarProducto(@PathVariable Long id) {

        boolean eliminado =
                productoService.eliminarProducto(id);

        if (!eliminado) {
            return new ApiResponse<>(
                    false,
                    "Producto no encontrado",
                    null);
        }

        return new ApiResponse<>(
                true,
                "Producto eliminado correctamente",
                null);
    }
}