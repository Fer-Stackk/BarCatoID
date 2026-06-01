package com.bar.barbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bar.barbackend.dto.ApiResponse;
import com.bar.barbackend.model.Categoria;
import com.bar.barbackend.service.CategoriaService;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {

    @Autowired
    private CategoriaService categoriaService;

    @GetMapping
    public ApiResponse<List<Categoria>> listarCategorias() {
        return new ApiResponse<>(
                true,
                "Lista de categorías",
                categoriaService.listarCategorias());
    }

    @PostMapping
    public ApiResponse<Categoria> crearCategoria(@RequestBody Categoria categoria) {
        return new ApiResponse<>(
                true,
                "Categoría creada correctamente",
                categoriaService.crearCategoria(categoria));
    }
}